import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { IncidentService } from '../../../core/services/incident.service';
import { IncidentPayload } from '../../../core/models/incident.model';

@Component({
 selector:'app-incident-form',standalone:true,
 imports:[CommonModule,ReactiveFormsModule,RouterLink,MatCardModule,MatFormFieldModule,MatInputModule,MatSelectModule,MatButtonModule],
 templateUrl:'./incident-form.html',styleUrl:'./incident-form.scss'
})
export class IncidentForm implements OnInit {
 private fb=inject(FormBuilder); private service=inject(IncidentService);
 private route=inject(ActivatedRoute); private router=inject(Router);
 id:number|null=null; loading=false; saving=false; error='';
 form=this.fb.group({
  title:['',[Validators.required,Validators.minLength(4),Validators.maxLength(150)]],
  description:['',[Validators.required,Validators.minLength(8)]],
  priority:['Medium',Validators.required],
  status:['Open',Validators.required],
  createdBy:[1,[Validators.required,Validators.min(1)]],
  assignedTo:[null as number|null]
 });
 get isEdit():boolean{return this.id!==null;}
 ngOnInit():void{
  const raw=this.route.snapshot.paramMap.get('id');
  if(raw){this.id=Number(raw);this.loading=true;this.service.getIncidentById(this.id).subscribe({
   next:item=>{this.form.patchValue({title:item.title,description:item.description,priority:item.priority,status:item.status,createdBy:item.createdBy,assignedTo:item.assignedTo});this.loading=false;},
   error:err=>{this.error=`Could not load incident (${err.status}).`;this.loading=false;}
  });}
 }
 save():void{
  if(this.form.invalid){this.form.markAllAsTouched();return;}
  const value=this.form.getRawValue();
  const payload:IncidentPayload={
   title:value.title!,description:value.description!,priority:value.priority!,status:value.status!,
   createdBy:Number(value.createdBy),assignedTo:value.assignedTo===null?null:Number(value.assignedTo),
   ...(this.isEdit?{}:{createdDate:new Date().toISOString(),resolvedDate:null})
  };
  this.saving=true;this.error='';
  const request=this.id===null?this.service.createIncident(payload):this.service.updateIncident(this.id,payload);
  request.subscribe({next:()=>this.router.navigate(['/incidents']),error:err=>{this.error=`Save failed (${err.status}). Verify API permissions and payload schema.`;this.saving=false;}});
 }
}
