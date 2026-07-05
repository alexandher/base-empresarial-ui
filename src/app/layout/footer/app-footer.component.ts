import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="appFooter">
      <span class="appFooter__muted">Enterprise UI Starter</span>
      <span class="appFooter__muted">Angular 17 + PrimeNG</span>
    </footer>
  `,
  styleUrl: './app-footer.component.scss'
})
export class AppFooterComponent {}

