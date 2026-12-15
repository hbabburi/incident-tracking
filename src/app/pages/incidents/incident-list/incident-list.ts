import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCardModule } from '@angular/material/card';
import { IncidentService } from '../../../core/services/incident.service';
import { Incident } from '../../../core/models/incident.model';

@Component({
 selector:'app-incident-list', standalone:true,
 imports:[CommonModule,RouterLink,FormsModule,MatTableModule,MatButtonModule,MatIconModule,MatFormFieldModule,MatInputModule,MatSelectModule,MatProgressSpinnerModule,MatCardModule],
 templateUrl:'./incident-list.html', styleUrl:'./incident-list.scss'
})
export class IncidentList implements OnInit {
 private readonly service=inject(IncidentService);
 private readonly changeDetector=inject(ChangeDetectorRef);
 incidents:Incident[]=[]; loading=false; error=''; title=''; priority=''; status='';
 displayedColumns=['incidentId','title','status','actions'];
 ngOnInit():void { this.load(); }
 load():void {
  this.loading=true; this.error='';
  const filters={title:this.title.trim(),priority:this.priority,status:this.status};
  const request=(filters.title||filters.priority||filters.status)
    ? this.service.searchIncidents(filters) : this.service.getAllIncidents();
  request.subscribe({next:data=>{this.incidents=Array.isArray(data)?data:[];this.loading=false;this.changeDetector.markForCheck();},
   error:err=>{this.error=err.status===0?'Network/CORS error: the API may not allow browser requests.':`API error: ${err.status}`;this.loading=false;this.changeDetector.markForCheck();}});
 }
 clear():void {this.title='';this.priority='';this.status='';this.load();}
 remove(item:Incident):void {
  if(!confirm(`Delete incident "${item.title}"?`)) return;
  this.service.deleteIncident(item.incidentId).subscribe({next:()=>this.load(),error:err=>{this.error=`Delete failed (${err.status}).`;this.changeDetector.markForCheck();}});
 }
}
