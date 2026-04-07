

import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models/user.model';
 
@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.css']
})
export class RegistrationComponent {
 
  user: User = {
    Username: '',
    Email: '',
    Password: '',
    MobileNumber: '',
    UserRole: ''
  };
 
  confirmValue: string = '';
 
  showPrimaryValue = false;
  showConfirmValue = false;
  primaryTouched = false;
  confirmTouched = false;
  submitted = false;
 
 
  errors = {
    username: '',
    email: '',
    secret: '',
    confirmValue: '',
    mobile: '',
    role: ''
  };
 
  constructor(private authService: AuthService, private router: Router) { }
 
  togglePrimary(): void {
    this.showPrimaryValue = !this.showPrimaryValue;
  }
 
  toggleConfirm(): void {
    this.showConfirmValue = !this.showConfirmValue;
  }
 
  preventCopyPaste(event: ClipboardEvent): void {
    event.preventDefault();
  }
 
  allowOnlyNumbers(event: KeyboardEvent): void {
    const allowed = ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab'];
    if (allowed.includes(event.key)) return;
    if (event.key < '0' || event.key > '9') event.preventDefault();
  }
 
  onMobileInput(value: string): void {
    let digits = '';
    for (const ch of value) if (ch >= '0' && ch <= '9') digits += ch;
    this.user.MobileNumber = digits.substring(0, 10);
    this.validateMobile();
  }
 
  validateUsername(): void {
    const v = this.user.Username.trim();
    if (!v) this.errors.username = 'Username is required.';
    else if (v.length < 3) this.errors.username = 'Minimum 3 characters required.';
    else this.errors.username = '';
  }
 
  validateEmail(): void {
    const v = this.user.Email.trim();
    if (!v) this.errors.email = 'Email is required.';
    else if (!v.includes('@')) this.errors.email = 'Enter a valid email.';
    else this.errors.email = '';
  }
 
  validatePrimary(): void {
    this.errors.secret = this.validateSecretValue(this.user.Password);
    this.validateConfirm();
  }
 
  private validateSecretValue(value: string): string {
    if (!value || value.trim().length === 0) return 'This field is required.';
    if (value.length < 8) return 'Minimum length is 8 characters.';
 
    let u = false, l = false, d = false, s = false;
 
    for (const ch of value) {
      if (ch >= 'A' && ch <= 'Z') u = true;
      else if (ch >= 'a' && ch <= 'z') l = true;
      else if (ch >= '0' && ch <= '9') d = true;
      else if (ch !== ' ') s = true;
    }
 
    if (!u || !l || !d || !s) {
      return `Value must include:
• One uppercase letter
• One lowercase letter
• One digit
• One special character`;
    }
 
    return '';
  }
 
  validateConfirm(): void {
    const v = this.confirmValue.trim();
    if (!v) this.errors.confirmValue = 'Confirmation field is required.';
    else if (this.user.Password !== this.confirmValue)
      this.errors.confirmValue = 'Confirm password did not match';
    else this.errors.confirmValue = '';
  }
 
  validateMobile(): void {
    const m = this.user.MobileNumber;
    if (!m) this.errors.mobile = 'Mobile number is required.';
    else if (m.length !== 10) this.errors.mobile = 'Enter 10 digit number.';
    else this.errors.mobile = '';
  }
 
  validateRole(): void {
    this.errors.role = this.user.UserRole ? '' : 'Role is required.';
  }
 
  private validateAll(): boolean {
    this.validateUsername();
    this.validateEmail();
    this.validatePrimary();
    this.validateConfirm();
    this.validateMobile();
    this.validateRole();
 
    return !Object.values(this.errors).some(e => e);
  }
 
  register(form: NgForm): void {
    if (!this.validateAll()) return;
 
    this.authService.register(this.user).subscribe({
      next: () => this.router.navigate(['/login']),
      error: () => alert('Registration failed. Please try again.')
    });
  }
}
 
 
