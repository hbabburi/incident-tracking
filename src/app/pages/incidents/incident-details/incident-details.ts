import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { IncidentService } from '../../../core/services/incident.service';
import { Incident } from '../../../core/models/incident.model';

@Component({
 selector:'app-incident-details',standalone:true,
 imports:[CommonModule,RouterLink,MatCardModule,MatButtonModule,MatIconModule],
 templateUrl:'./incident-details.html',styleUrl:'./incident-details.scss'
})
export class IncidentDetails implements OnInit {
 private route=inject(ActivatedRoute); private service=inject(IncidentService);
 private changeDetector=inject(ChangeDetectorRef);
 incident:Incident|null=null;loading=true;error='';
 ngOnInit():void{
  const id=Number(this.route.snapshot.paramMap.get('id'));
  this.service.getIncidentById(id).subscribe({next:item=>{this.incident=item;this.loading=false;this.changeDetector.markForCheck();},error:err=>{this.error=`Could not load incident (${err.status}).`;this.loading=false;this.changeDetector.markForCheck();}});
 }
}
