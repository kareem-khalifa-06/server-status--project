import { Component, DestroyRef, effect, inject, OnDestroy, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-server-status',
  standalone: true,
  imports: [],
  templateUrl: './server-status.component.html',
  styleUrl: './server-status.component.css',
  host:{
    id:'status'
  }
})
export class ServerStatusComponent implements OnInit{
  private interval?:ReturnType<typeof setInterval>
  private destroyRef=inject(DestroyRef);
  constructor(){
    //subscribes on signals and runs whenerver it's value changes
    effect(()=>{
      console.log(this.currentStatus());
    });
  }
  ngOnInit(): void {
  const interval=setInterval(()=>{
       const rnd=Math.random();
       if(rnd<0.5) this.currentStatus.set('online'); 
       if(rnd<0.9) this.currentStatus.set('offline'); 
       else this.currentStatus.set('unkown');
  },5000)
  this.destroyRef.onDestroy(()=>{
    clearInterval(interval);
  }); 
  } 
  // ngOnDestroy(): void {
  //   clearTimeout(this.interval);
  // }
  ngAfterViewInit(){
  
  }

  currentStatus =signal<string>('online') ;

}
