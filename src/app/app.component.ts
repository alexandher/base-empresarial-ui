import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { ToastModule } from 'primeng/toast';
import { PrimeNGConfig } from 'primeng/api';

import { ThemeService } from './core/services/theme.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ToastModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  constructor(
    private readonly primeng: PrimeNGConfig,
    private readonly theme: ThemeService
  ) {
    this.theme.init();
    this.primeng.ripple = true;
  }
}
