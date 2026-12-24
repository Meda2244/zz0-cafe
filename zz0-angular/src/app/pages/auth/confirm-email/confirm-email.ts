import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormField, form, maxLength, minLength, required, submit } from '@angular/forms/signals';
import { toast } from 'ngx-sonner';
import { AuthService } from '../../../services/auth-service';
import { errorMessage } from '../../../utils/http-error';
import { IUser } from '../../../models/user';

@Component({
  selector: 'app-confirm-email',
  imports: [FormField, RouterLink],
  templateUrl: './confirm-email.html'
})
export class ConfirmEmail {
  private authService = inject(AuthService);
  private router = inject(Router);

  // There is no mail server in this project, so the api returns the code in the response.
  devOtp = signal(sessionStorage.getItem('otp') ?? '');

  confirmModel = signal<Pick<IUser, 'email' | 'confirmOTP'>>({
    email: sessionStorage.getItem('email') ?? '',
    confirmOTP: sessionStorage.getItem('otp') ?? ''
  });

  confirmForm = form(this.confirmModel, schema => {
    required(schema.email, { message: 'email is required' });
    required(schema.confirmOTP, { message: 'otp is required' });
    minLength(schema.confirmOTP, 6, { message: 'otp must be 6 digits' });
    maxLength(schema.confirmOTP, 6, { message: 'otp must be 6 digits' });
  });

  showError(field: any) {
    return field.errors().length && (field.touched() || field.dirty());
  }

  onSubmit(event: SubmitEvent) {
    event.preventDefault();
    submit(this.confirmForm, async (res) => {
      try {
        const value = res().value();
        await this.authService.confirmEmail({ email: value.email, otp: value.confirmOTP });
        sessionStorage.removeItem('otp');
        sessionStorage.removeItem('email');
        toast.success('email confirmed, you can sign in now');
        this.router.navigateByUrl('/auth/login');
      } catch (error) {
        toast.error(errorMessage(error));
      }
    });
  }

  async resendOtp() {
    const email = this.confirmModel().email;
    if (!email) {
      toast.error('email is required');
      return;
    }
    try {
      const sent = await this.authService.resendOtp({ email });
      if (sent?.otp) {
        this.devOtp.set(sent.otp);
        sessionStorage.setItem('otp', sent.otp);
        this.confirmModel.update(model => ({ ...model, confirmOTP: sent.otp ?? '' }));
      }
      toast.success(sent?.otp ? `a new code was generated: ${sent.otp}` : 'a new code was sent to your email');
    } catch (error) {
      toast.error(errorMessage(error));
    }
  }
}
