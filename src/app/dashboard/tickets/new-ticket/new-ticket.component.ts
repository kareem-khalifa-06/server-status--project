
 import { AfterViewInit, Component, ElementRef, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { ButtonComponent } from "../../../shared/button/button.component";
import { CotrolComponent } from "../../../shared/cotrol/cotrol.component";
import { FormsModule } from '@angular/forms';
import { Ticket } from '../../../ticket';
import { retryWhen } from 'rxjs';

@Component({
  selector: 'app-new-ticket',
  standalone: true,
  imports: [ButtonComponent, CotrolComponent,FormsModule],
  templateUrl: './new-ticket.component.html',
  styleUrl: './new-ticket.component.css'
})
export class NewTicketComponent implements AfterViewInit,OnInit{
  @ViewChild('form') form?:ElementRef<HTMLFormElement>;
  @Output() add=new EventEmitter<Ticket>();
ngOnInit(): void {
   console.log('on init')
  console.log(this.form?.nativeElement);
}
ngAfterViewInit(): void {
  // Angular is able to access viewed children
  console.log('after view init');
  console.log(this.form?.nativeElement);
}
onSubmit(title:HTMLInputElement,request:HTMLTextAreaElement){

  console.log(title.value,request.value);
  this.add.emit({
    title:title.value,
    request:request.value,
    id:crypto.randomUUID(),
    status:'open'
  })
 this.form?.nativeElement.reset();
}
 
}
