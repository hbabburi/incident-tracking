import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Incident, IncidentPayload, IncidentUser } from '../models/incident.model';

@Injectable({ providedIn: 'root' })
export class IncidentService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiUrl;

  private unwrap<T>(response: any): T {
    if (response && 'data' in response) return response.data as T;
    if (response && 'result' in response) return response.result as T;
    return response as T;
  }

  getAllIncidents(): Observable<Incident[]> {
    return this.http.get<any>(`${this.baseUrl}/getAllIncidents`, { cache: 'no-cache' })
      .pipe(map(response => this.unwrap<Incident[]>(response) ?? []));
  }

  getAllUsers(): Observable<IncidentUser[]> {
    return this.http.get<any>(`${this.baseUrl}/GetAllUsers`)
      .pipe(map(response => this.unwrap<IncidentUser[]>(response) ?? []));
  }

  getIncidentById(id: number): Observable<Incident> {
    return this.http.get<any>(`${this.baseUrl}/getIncident/${id}`)
      .pipe(map(response => this.unwrap<Incident>(response)));
  }

  searchIncidents(filters: { title?: string; priority?: string; status?: string }): Observable<Incident[]> {
    let params = new HttpParams();
    if (filters.title) params = params.set('title', filters.title);
    if (filters.priority) params = params.set('priority', filters.priority);
    if (filters.status) params = params.set('status', filters.status);
    return this.http.get<any>(`${this.baseUrl}/searchIncidents`, { params })
      .pipe(map(response => this.unwrap<Incident[]>(response) ?? []));
  }

  createIncident(payload: IncidentPayload): Observable<any> {
    return this.http.post(`${this.baseUrl}/createIncident`, payload);
  }

  updateIncident(id: number, payload: IncidentPayload): Observable<any> {
    return this.http.put(`${this.baseUrl}/updateIncident/${id}`, payload);
  }

  deleteIncident(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/deleteIncident/${id}`);
  }

  getComments(incidentId: number): Observable<any[]> {
    return this.http.get<any>(`${this.baseUrl}/getComments/${incidentId}`)
      .pipe(map(response => this.unwrap<any[]>(response) ?? []));
  }

  createComment(payload: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/createComment`, payload);
  }
}
