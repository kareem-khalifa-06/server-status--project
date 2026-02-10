import { Ticket } from './../../ticket';
import { Component } from '@angular/core';
import { NewTicketComponent } from './new-ticket/new-ticket.component';
import { TicketComponent } from "./ticket/ticket.component";


@Component({
  selector: 'app-tickets',
  standalone: true,
  imports: [NewTicketComponent, TicketComponent],
  templateUrl: './tickets.component.html',
  styleUrl: './tickets.component.css',
  host:{
    id:'tickets'
  }
})
export class TicketsComponent {
tickets:Ticket[]=[];
onAdd(ticket:Ticket){
  this.tickets.push(ticket);
}
onClose(id:string){
   this.tickets=this.tickets.map((ticket)=>{
    if(ticket.id===id){
      return{...ticket,
        status:'closed'
      }
    }
    return ticket;
   })
}
}
