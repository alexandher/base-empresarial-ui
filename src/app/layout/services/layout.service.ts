import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LayoutService {
  private readonly mobileSidebarOpenSig = signal(false);

  readonly mobileSidebarOpen = this.mobileSidebarOpenSig.asReadonly();

  openMobileSidebar(): void {
    this.mobileSidebarOpenSig.set(true);
  }

  closeMobileSidebar(): void {
    this.mobileSidebarOpenSig.set(false);
  }

  toggleMobileSidebar(): void {
    this.mobileSidebarOpenSig.update((v) => !v);
  }
}

