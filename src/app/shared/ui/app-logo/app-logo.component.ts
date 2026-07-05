import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-logo',
  standalone: true,
  imports: [RouterLink],
  template: `
    <a class="appLogo" [routerLink]="routerLink">
      <span class="appLogo__mark">AM</span>
      <span class="appLogo__name">{{ name }}</span>
    </a>
  `,
  styleUrl: './app-logo.component.scss'
})
export class AppLogoComponent {
  @Input() name = 'App Movil';
  @Input() routerLink: string | any[] = ['/dashboard'];
}

