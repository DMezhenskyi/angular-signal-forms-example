import { Component, signal } from '@angular/core';
import { Control, disabled, form, required } from '@angular/forms/signals';
import { JsonPipe } from '@angular/common';
import { Feedback } from './model';
import { ReactionPicker } from './reaction-picker';

@Component({
  selector: 'app-root',
  imports: [Control, JsonPipe, ReactionPicker],
  template: `
    <h3>Feedback Signal Form</h3>
    <form>
      <label for="feedback-label">Enter your feedback: </label>
      <textarea [control]="form.text" placeholder="Leave feedback here..." id="feedback-label"></textarea>
      
      <reaction-picker [control]="form.reaction" />
      
      <button [disabled]="!form().valid()">Save</button>
    </form>
    
    <div class="form-value">Form Value:</div>
    <pre>{{ form().value() | json }}</pre>
  `,
})
export class App {
  protected readonly feedback = signal<Feedback>({
    text: '',
    reaction: '😊'
  });
  protected readonly form = form(this.feedback, (path) => {
    required(path.reaction),
    disabled(path.reaction,
      ({valueOf}) => valueOf(path.text).length === 0 
    )
  });
}
