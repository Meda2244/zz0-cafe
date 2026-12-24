import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormField, form, minLength, pattern, required, submit } from '@angular/forms/signals';
import { toast } from 'ngx-sonner';
import { AuthService } from '../../../services/auth-service';
import { errorMessage } from '../../../utils/http-error';
import { IUser } from '../../../models/user';

@Component({
  selector: 'app-signup',
  imports: [FormField, RouterLink],
  templateUrl: './signup.html'
})
export class Signup {
  private authService = inject(AuthService);
  private router = inject(Router);

  showPassword = signal(false);

  togglePassword() {
    this.showPassword.set(!this.showPassword());
  }

  signupModel = signal<Pick<IUser, 'name' | 'email' | 'password'>>({
    name: '',
    email: '',
    password: ''
  });

  signupForm = form(this.signupModel, schema => {
    required(schema.name, { message: 'name is required' });
    minLength(schema.name, 3, { message: 'name must be 3 characters or more' });
    required(schema.email, { message: 'email is required' });
    required(schema.password, { message: 'password is required' });
    minLength(schema.password, 8, { message: 'the password needs at least 8 characters' });
    pattern(schema.password, /[A-Za-z]/, { message: 'the password needs at least one letter' });
    pattern(schema.password, /[0-9]/, { message: 'the password needs at least one number' });
  });

  showError(field: any) {
    return field.errors().length && (field.touched() || field.dirty());
  }

  onSubmit(event: SubmitEvent) {
    event.preventDefault();
    submit(this.signupForm, async (res) => {
      try {
        const value = res().value();
        const created = await this.authService.signup(value);
        sessionStorage.setItem('email', value.email);
        sessionStorage.removeItem('otp');
        if (created?.otp) sessionStorage.setItem('otp', created.otp);
        toast.success('account created, enter the confirmation code');
        this.router.navigateByUrl('/auth/confirm-email');
      } catch (error) {
        toast.error(errorMessage(error));
      }
    });
  }
}
