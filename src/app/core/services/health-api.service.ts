import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface HealthResponse {
  status: string;
  time?: string;
}

@Injectable({ providedIn: 'root' })
export class HealthApiService {
  constructor(private readonly http: HttpClient) {}

  getHealth() {
    return this.http.get<HealthResponse>('/health');
  }
}

