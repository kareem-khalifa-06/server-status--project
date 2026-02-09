import { Component, Input } from '@angular/core';

@Component({
  // any button has attr=appButton are controlled by this comp
  selector: 'button[appButton]',
  standalone: true,
  imports: [],
  templateUrl: './button.component.html',
  styleUrl: './button.component.css'
})
export class ButtonComponent {

}
