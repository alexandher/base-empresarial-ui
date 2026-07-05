import { Component } from '@angular/core';
import { AsyncPipe, NgIf } from '@angular/common';

import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { DividerModule } from 'primeng/divider';

import { HealthApiService } from '../../../core/services/health-api.service';
import { catchError, of } from 'rxjs';

@Component({
  selector: 'app-dashboard-home',
  standalone: true,
  imports: [NgIf, AsyncPipe, CardModule, TagModule, ButtonModule, DividerModule],
  templateUrl: './dashboard-home.component.html',
  styleUrl: './dashboard-home.component.scss'
})
export class DashboardHomeComponent {
  readonly health$ = this.api.getHealth().pipe(catchError(() => of(null)));

  constructor(private readonly api: HealthApiService) {}
}
