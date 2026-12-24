import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';
import { IUser } from '../models/user';

export interface IAuthResponse {
  status: string;
  message?: string;
  token?: string;
  user?: IUser;
  otp?: string;
}

export interface IMeResponse {
  status: string;
  user?: IUser;
  data?: IUser;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  http = inject(HttpClient);

  apiLink = `${environment.apiLink}/auth`;

  async signup(data: Pick<IUser, 'name' | 'email' | 'password'>) {
    return await firstValueFrom(this.http.post<IAuthResponse>(`${this.apiLink}/signup`, data));
  }

  async login(data: Pick<IUser, 'email' | 'password'>) {
    const res: IAuthResponse = await firstValueFrom(this.http.post<IAuthResponse>(`${this.apiLink}/login`, data));
    if (res?.token) this.setToken(res.token);
    if (res?.user) this.setUser(res.user);
    return res;
  }

  async confirmEmail(data: { email: string; otp: string }) {
    return await firstValueFrom(this.http.post<IAuthResponse>(`${this.apiLink}/confirm-email`, data));
  }

  async resendOtp(data: { email: string }) {
    return await firstValueFrom(this.http.post<IAuthResponse>(`${this.apiLink}/resend-otp`, data));
  }

  async forgotPassword(data: Pick<IUser, 'email'>) {
    return await firstValueFrom(this.http.post<IAuthResponse>(`${this.apiLink}/forgot-password`, data));
  }

  async resetPassword(token: string, data: Pick<IUser, 'password'>) {
    return await firstValueFrom(this.http.patch<IAuthResponse>(`${this.apiLink}/reset-password/${token}`, data));
  }

  async updateTheme(theme: 'light' | 'dark'): Promise<IAuthResponse> {
    return await firstValueFrom(this.http.patch<IAuthResponse>(`${this.apiLink}/me`, { theme }));
  }

  async getProfile() {
    return await firstValueFrom(this.http.get<IMeResponse>(`${this.apiLink}/me`));
  }

  getToken() {
    return localStorage.getItem('token');
  }

  setToken(token: string) {
    localStorage.setItem('token', token);
  }

  getUser(): IUser | null {
    const raw = localStorage.getItem('user');
    if (!raw) return null;
    try {
      return JSON.parse(raw) as IUser;
    } catch (error) {
      return null;
    }
  }

  setUser(user: IUser) {
    localStorage.setItem('user', JSON.stringify(user));
  }

  getRole(): string | null {
    return this.getUser()?.role ?? null;
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  isLogged() {
    return !!localStorage.getItem('token');
  }
}
