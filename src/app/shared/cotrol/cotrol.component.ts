import { Component, contentChild, ContentChild, ContentChildren, ElementRef, HostBinding, HostListener, inject, input, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-cotrol',
  standalone: true,
  imports: [],
  templateUrl: './cotrol.component.html',
  styleUrl: './cotrol.component.css',
  encapsulation:ViewEncapsulation.None,
  host:{
    class:'control',
    '(click)':'onClick()'
  }
})  
export class CotrolComponent {
  // @HostBinding('class') className='control'
  // @HostListener() 
label=input.required<string>();
private el= inject(ElementRef);
@ContentChild('input') inputValue!:ElementRef<HTMLInputElement|HTMLTextAreaElement>;
onClick(){

  console.log(this.inputValue.nativeElement.value);
  
}
}
  