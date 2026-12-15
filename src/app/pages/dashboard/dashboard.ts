import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { IncidentService } from '../../core/services/incident.service';
import { Incident } from '../../core/models/incident.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule, MatIconModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {
  private readonly service = inject(IncidentService);
  incidents: Incident[] = [];
  loading = true;
  error = '';

  get openCount(): number { return this.incidents.filter(x => x.status?.toLowerCase() === 'open').length; }
  get progressCount(): number { return this.incidents.filter(x => x.status?.toLowerCase().includes('progress')).length; }
  get resolvedCount(): number { return this.incidents.filter(x => ['resolved','closed'].includes(x.status?.toLowerCase())).length; }

  ngOnInit(): void {
    this.service.getAllIncidents().subscribe({
      next: data => { this.incidents = Array.isArray(data) ? data : []; this.loading = false; },
      error: err => { this.error = this.message(err); this.loading = false; }
    });
  }
  private message(err: any): string {
    if (err.status === 0) return 'Could not reach the API. Check network access and browser CORS restrictions.';
    return `API request failed (${err.status || 'unknown'}). Check whether this API requires authorization.`;
  }
}
