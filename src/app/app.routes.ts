import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { IncidentList } from './pages/incidents/incident-list/incident-list';
import { IncidentForm } from './pages/incidents/incident-form/incident-form';
import { IncidentDetails } from './pages/incidents/incident-details/incident-details';

export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'incidents', component: IncidentList },
  { path: 'incidents/new', component: IncidentForm },
  { path: 'incidents/:id/edit', component: IncidentForm },
  { path: 'incidents/:id', component: IncidentDetails },
  { path: '**', redirectTo: '' }
];
