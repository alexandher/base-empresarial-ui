import { DOCUMENT } from '@angular/common';
import { InjectionToken, Injectable, computed, effect, inject, signal } from '@angular/core';

export type ThemeMode = 'light' | 'dark';
export type ThemePreference = ThemeMode | 'system';

export interface ThemeConfig {
  storageKey: string;
  primengTheme: {
    light: string;
    dark: string;
  };
}

export const THEME_CONFIG = new InjectionToken<ThemeConfig>('THEME_CONFIG');

const DEFAULT_CONFIG: ThemeConfig = {
  storageKey: 'theme.preference',
  primengTheme: {
    light: 'lara-light-blue',
    dark: 'lara-dark-blue'
  }
};

function isThemePreference(value: unknown): value is ThemePreference {
  return value === 'light' || value === 'dark' || value === 'system';
}

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly doc = inject(DOCUMENT);
  private readonly config = inject(THEME_CONFIG, { optional: true }) ?? DEFAULT_CONFIG;

  private readonly mediaQuery =
    typeof window !== 'undefined' ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  private readonly prefersDarkSig = signal<boolean>(this.mediaQuery?.matches ?? false);

  private readonly preferenceSig = signal<ThemePreference>('system');
  readonly preference = this.preferenceSig.asReadonly();

  readonly mode = computed<ThemeMode>(() => {
    const pref = this.preferenceSig();
    if (pref === 'system') return this.prefersDarkSig() ? 'dark' : 'light';
    return pref;
  });

  readonly primengThemeName = computed(() =>
    this.mode() === 'dark' ? this.config.primengTheme.dark : this.config.primengTheme.light
  );

  private initialized = false;

  init(): void {
    if (this.initialized) return;
    this.initialized = true;

    // Load persisted preference (if any) once.
    const stored = this.safeReadStorage(this.config.storageKey);
    if (isThemePreference(stored)) this.preferenceSig.set(stored);

    // Track OS theme changes if preference is "system".
    if (this.mediaQuery) {
      const listener = (e: MediaQueryListEvent) => this.prefersDarkSig.set(e.matches);
      this.mediaQuery.addEventListener('change', listener);
    }

    // Persist preference changes.
    effect(() => {
      this.safeWriteStorage(this.config.storageKey, this.preferenceSig());
    });

    // Apply to DOM + PrimeNG theme.
    effect(() => {
      const mode = this.mode();
      this.applyDomMode(mode);
      this.applyPrimeNgTheme(this.primengThemeName());
    });
  }

  setPreference(pref: ThemePreference): void {
    this.preferenceSig.set(pref);
  }

  toggle(): void {
    const next: ThemeMode = this.mode() === 'dark' ? 'light' : 'dark';
    this.preferenceSig.set(next);
  }

  private applyDomMode(mode: ThemeMode): void {
    const el = this.doc.documentElement;
    el.dataset['theme'] = mode;
    el.style.colorScheme = mode;
    el.dataset['themePref'] = this.preferenceSig();
  }

  private applyPrimeNgTheme(themeName: string): void {
    const linkId = 'primeng-theme';
    const href = `assets/primeng/themes/${themeName}/theme.css`;

    let link = this.doc.getElementById(linkId) as HTMLLinkElement | null;
    if (!link) {
      link = this.doc.createElement('link');
      link.id = linkId;
      link.rel = 'stylesheet';
      this.doc.head.appendChild(link);
    }

    if (link.href.endsWith(href)) return;
    link.href = href;
  }

  private safeReadStorage(key: string): string | null {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  private safeWriteStorage(key: string, value: string): void {
    try {
      localStorage.setItem(key, value);
    } catch {
      // ignore
    }
  }
}
