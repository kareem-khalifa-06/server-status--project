import { Component, Input, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-dashboard-item',
  standalone: true,
  imports: [],
  templateUrl: './dashboard-item.component.html',
  styleUrl: './dashboard-item.component.css',
  // host:{
  //   class:'dashboard-item',

  // }
})
export class DashboardItemComponent {
@Input({required:true}) imageSrc!:string;
@Input({required:true}) imageAlt!:string;
@Input({required:true}) title!:string;
}
