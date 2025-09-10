import { Component, signal } from '@angular/core';
import { apply, Control, email, form, minLength, required, schema, Schema, submit } from '@angular/forms/signals';
interface User {
  firstName: string;
  lastName: string;
  email: string;
  notifyByEmail: boolean
}

const nameSchema: Schema<string> = schema((path) => {
  required(path, { message: `This field is required` }),
  minLength(path, 3, { message: `The value is too short` })
})

@Component({
  selector: 'app-root',
  imports: [Control],
  template: `
    <h3>SignUp Signal Form</h3>
    <form (submit)="onSubmit($event)">
      <input [control]="signupForm.firstName" placeholder="Enter Your Name" type="text" />
      @for (error of signupForm.firstName().errors(); track $index) {
        <div class="error">{{error.message}}</div>        
      }
      <input [control]="signupForm.lastName" placeholder="Your Last Name" type="text" />
      @for (error of signupForm.lastName().errors(); track $index) {
        <div class="error">{{error.message}}</div>        
      }
      <input [control]="signupForm.email" placeholder="Provide valid Email" type="email" />
      @for (error of signupForm.email().errors(); track $index) {
        <div class="error">{{error.message}}</div>        
      }
      <label> Notify By Email:
        <input [control]="signupForm.notifyByEmail" type="checkbox" />
      </label>
      <button [disabled]="signupForm().submitting() || !signupForm().valid()" type="submit">Save</button>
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
  protected readonly signupForm = form(this.user, (path) => {
    apply(path.firstName, nameSchema),
    apply(path.lastName, nameSchema),
    
    email(path.email, { message: `This is invalid email` }),
    required(path.email, {
      when: ({valueOf}) => valueOf(path.notifyByEmail) === true,
      message: `This field is required...` },
    )
  });
  
  protected onSubmit(event: Event) {
    submit(this.signupForm, async (form) => {
      try {
        await fetch('https://dummyjson.com/users/2', {
          method: 'PUT',
          body: JSON.stringify(form().value()),
        });
        form().reset();
        // throw Error(`Could not save user with this email...`)
        return undefined;
      } catch(e) {
        return [{
          kind: 'server',
          field: form.email,
          message: (e as Error).message
        }]
      }
    })
    event.preventDefault();
  }
}
