import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { IncidentService } from '../../core/services/incident.service';
import { Incident } from '../../core/models/incident.model';
import { finalize, timeout } from 'rxjs';

const SAMPLE_INCIDENTS: Incident[] = [
  { incidentId: 9001, title: 'Unable to access VPN', description: 'Remote access fails after the latest update.', priority: 'High', status: 'Open', createdBy: 1, assignedTo: 2, createdDate: '2026-12-12T09:00:00Z', resolvedDate: null },
  { incidentId: 9002, title: 'Laptop will not start', description: 'Device shuts down before the login screen appears.', priority: 'Critical', status: 'In Progress', createdBy: 2, assignedTo: 3, createdDate: '2026-12-11T14:30:00Z', resolvedDate: null },
  { incidentId: 9003, title: 'Request for design software', description: 'Install the approved design application.', priority: 'Medium', status: 'Resolved', createdBy: 3, assignedTo: 1, createdDate: '2026-12-10T11:15:00Z', resolvedDate: '2026-12-11T10:00:00Z' },
  { incidentId: 9004, title: 'Printer connection issue', description: 'The second-floor printer is not appearing on the network.', priority: 'Low', status: 'Open', createdBy: 1, assignedTo: null, createdDate: '2026-12-09T08:45:00Z', resolvedDate: null },
  { incidentId: 9005, title: 'Email sync is delayed', description: 'New messages are arriving several minutes late.', priority: 'High', status: 'Closed', createdBy: 2, assignedTo: 3, createdDate: '2026-12-08T16:20:00Z', resolvedDate: '2026-12-09T12:10:00Z' }
];

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule, MatIconModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {
  private readonly service = inject(IncidentService);
  private readonly changeDetector = inject(ChangeDetectorRef);
  incidents: Incident[] = SAMPLE_INCIDENTS;
  loading = true;
  error = '';
  usingSampleData = true;

  get openCount(): number { return this.incidents.filter(x => x.status?.toLowerCase() === 'open').length; }
  get progressCount(): number { return this.incidents.filter(x => x.status?.toLowerCase().includes('progress')).length; }
  get resolvedCount(): number { return this.incidents.filter(x => ['resolved','closed'].includes(x.status?.toLowerCase())).length; }

  ngOnInit(): void {
    this.loadIncidents();
  }

  loadIncidents(): void {
    this.loading = true;
    this.error = '';
    this.service.getAllIncidents().pipe(
      timeout({ first: 10000 }),
      finalize(() => {
        this.loading = false;
        this.changeDetector.markForCheck();
      })
    ).subscribe({
      next: data => {
        this.incidents = Array.isArray(data)
          ? [...data].sort((left, right) => Date.parse(right.createdDate) - Date.parse(left.createdDate))
          : [];
        this.usingSampleData = false;
      },
      error: err => { this.showSampleData(this.message(err)); }
    });
  }

  private showSampleData(reason: string): void {
    this.incidents = SAMPLE_INCIDENTS;
    this.error = `${reason} Showing sample incidents instead.`;
    this.usingSampleData = true;
    this.loading = false;
  }

  private message(err: any): string {
    if (err.name === 'TimeoutError') return 'The API did not respond in time.';
    if (err.status === 0) return 'Could not reach the API. Check network access and browser CORS restrictions.';
    return `API request failed (${err.status || 'unknown'}). Check whether this API requires authorization.`;
  }
}
