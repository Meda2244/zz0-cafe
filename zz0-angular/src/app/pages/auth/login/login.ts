import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormField, form, required, submit } from '@angular/forms/signals';
import { toast } from 'ngx-sonner';
import { AuthService } from '../../../services/auth-service';
import { errorMessage } from '../../../utils/http-error';
import { IUser } from '../../../models/user';

@Component({
  selector: 'app-login',
  imports: [FormField, RouterLink],
  templateUrl: './login.html'
})
export class Login {
  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  returnUrl = computed(() => this.route.snapshot.queryParamMap.get('returnUrl'));

  showPassword = signal(false);

  togglePassword() {
    this.showPassword.set(!this.showPassword());
  }

  loginModel = signal<Pick<IUser, 'email' | 'password'>>({
    email: '',
    password: ''
  });

  loginForm = form(this.loginModel, schema => {
    required(schema.email, { message: 'email is required' });
    required(schema.password, { message: 'password is required' });
  });

  showError(field: any) {
    return field.errors().length && (field.touched() || field.dirty());
  }

  onSubmit(event: SubmitEvent) {
    event.preventDefault();
    submit(this.loginForm, async (res) => {
      try {
        const response = await this.authService.login(res().value());
        if (!response?.token) {
          toast.error('login failed');
          return;
        }
        toast.success('signed in successfully');
        const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
        this.router.navigateByUrl(returnUrl && returnUrl.startsWith('/') ? returnUrl : '/home');
      } catch (error) {
        toast.error(errorMessage(error));
      }
    });
  }
}
