import { Component, signal } from '@angular/core';
import { Control, form } from '@angular/forms/signals';
import { JsonPipe } from '@angular/common';
import { Feedback } from './model';

@Component({
  selector: 'app-root',
  imports: [Control, JsonPipe],
  template: `
    <h3>Feedback Signal Form</h3>
    <form>
      <label for="feedback-label">Enter your feedback: </label>
      <textarea [control]="form.text" placeholder="Leave feedback here..." id="feedback-label"></textarea>
      <button [disabled]="!form().valid()">Save</button>
    </form>
    
    <div class="form-value">Form Value:</div>
    <pre>{{ form().value() | json }}</pre>
  `,
})
export class App {
  protected readonly feedback = signal<Feedback>({
    text: '',
    reaction: null
  });
  protected readonly form = form(this.feedback);
}
