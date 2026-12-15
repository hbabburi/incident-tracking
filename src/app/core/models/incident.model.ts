export type IncidentPriority = 'Critical' | 'High' | 'Medium' | 'Low';
export type IncidentStatus = 'Open' | 'In Progress' | 'Resolved' | 'Closed';

export interface Incident {
  incidentId: number;
  title: string;
  description: string;
  priority: IncidentPriority | string;
  status: IncidentStatus | string;
  createdBy: number;
  assignedTo: number | null;
  createdDate: string;
  resolvedDate: string | null;
}

export interface IncidentPayload {
  title: string;
  description: string;
  priority: string;
  status: string;
  createdBy: number;
  assignedTo: number | null;
  createdDate?: string;
  resolvedDate?: string | null;
}
