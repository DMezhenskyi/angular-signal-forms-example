import { Component, signal } from '@angular/core';
interface User {
  firstName: string;
  lastName: string;
  email: string;
  notifyByEmail: boolean
}

@Component({
  selector: 'app-root',
  template: `
    <h3>SignUp Signal Form</h3>
    <form (submit)="onSubmit($event)">
      <input placeholder="Enter Your Name" type="text" />
      <input placeholder="Your Last Name" type="text" />
      <input placeholder="Provide valid Email" type="email" />
      <label> Notify By Email:
        <input type="checkbox" />
      </label>
      <button type="submit">Save</button>
    </form>
  `,
})
export class App {
  protected readonly user = signal<User>({
    firstName: '',
    lastName: '',
    email: '',
    notifyByEmail: false,
  });

  protected onSubmit(event: Event) {
    event.preventDefault();
  }
}
