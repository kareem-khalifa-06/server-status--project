import { Component, EventEmitter, input, signal,Output } from '@angular/core';
import { Ticket } from '../../../ticket';

@Component({
  selector: 'app-ticket',
  standalone: true,
  imports: [],
  templateUrl: './ticket.component.html',
  styleUrl: './ticket.component.css'
})
export class TicketComponent {
data=input.required<Ticket>();
detailsVisible=signal(true);
@Output() close=new EventEmitter();
toggleDetailsVisibility(){
 // this.detailsVisible.set(!this.detailsVisible());
  this.detailsVisible.update((wasViisble)=>!wasViisble);
}
markAsCompleted(){
  this.close.emit();
  console.log('Completed')
}
}
