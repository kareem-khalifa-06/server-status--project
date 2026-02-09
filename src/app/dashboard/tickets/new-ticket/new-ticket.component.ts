
 import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ButtonComponent } from "../../../shared/button/button.component";
import { CotrolComponent } from "../../../shared/cotrol/cotrol.component";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-new-ticket',
  standalone: true,
  imports: [ButtonComponent, CotrolComponent,FormsModule],
  templateUrl: './new-ticket.component.html',
  styleUrl: './new-ticket.component.css'
})
export class NewTicketComponent implements AfterViewInit,OnInit{
  @ViewChild('form') form?:ElementRef<HTMLFormElement>;
ngOnInit(): void {
   console.log('on init')
  console.log(this.form?.nativeElement);
}
ngAfterViewInit(): void {
  // Angular is able to select viewed children
  console.log('after view init');
  console.log(this.form?.nativeElement);
}
onSubmit(title:HTMLInputElement,request:HTMLTextAreaElement){

  console.log(title.value,request.value);
 this.form?.nativeElement.reset();
}
 
}
