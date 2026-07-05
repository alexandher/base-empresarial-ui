import { Component, computed } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

import { PanelMenuModule } from 'primeng/panelmenu';
import { SidebarModule } from 'primeng/sidebar';
import { ButtonModule } from 'primeng/button';
import { MenuItem } from 'primeng/api';

import { LayoutService } from '../services/layout.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [SidebarModule, PanelMenuModule, ButtonModule, RouterLink, RouterLinkActive],
  templateUrl: './app-sidebar.component.html',
  styleUrl: './app-sidebar.component.scss'
})
export class AppSidebarComponent {
  readonly items = computed<MenuItem[]>(() => [
    {
      label: 'Inicio',
      icon: 'pi pi-home',
      routerLink: ['/dashboard']
    },
    {
      label: 'Gestion',
      icon: 'pi pi-briefcase',
      items: [
        { label: 'Clientes', icon: 'pi pi-users', disabled: true },
        { label: 'Facturacion', icon: 'pi pi-file', disabled: true }
      ]
    }
  ]);

  constructor(
    readonly layout: LayoutService,
    private readonly auth: AuthService,
    private readonly router: Router
  ) {}

  logout(): void {
    this.auth.logout();
    this.layout.closeMobileSidebar();
    this.router.navigate(['/auth/login']);
  }
}

