import { Component, signal } from '@angular/core';

@Component({
  selector: 'reaction-picker',
  template: `
    @for (reaction of reactions(); track $index) {
      <div class="reaction" [class.selected]="isSelected(reaction)"
          (click)="selected.set(reaction)">
        {{ reaction }}
      </div>
    }
  `,
})
export class ReactionPicker {
  reactions = signal(['🤬', '😠', '😐', '😊', '😍']);

  selected = signal<string | null>(null);

  protected isSelected(reaction: string) {
    return this.selected() === reaction;
  }
}
