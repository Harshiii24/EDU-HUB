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

  confirmPassword: string = '';

  showPassword: boolean = false;
  showConfirmPassword: boolean = false;
  serverError: string = '';

  errors = {
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    mobile: '',
    role: ''
  };

  constructor(private authService: AuthService, private router: Router) { }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPassword(): void {
    this.showConfirmPassword = !this.showConfirmPassword;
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
    for (let i = 0; i < value.length; i++) {
      const ch = value[i];
      if (ch >= '0' && ch <= '9') digits += ch;
    }

    if (digits.length > 10) digits = digits.substring(0, 10);
    this.user.MobileNumber = digits;


    this.validateMobile();
  }

  private clearAllErrors(): void {
    this.errors.username = '';
    this.errors.email = '';
    this.errors.password = '';
    this.errors.confirmPassword = '';
    this.errors.mobile = '';
    this.errors.role = '';
  }

  private isLetter(ch: string): boolean {
    const code = ch.charCodeAt(0);
    return (code >= 65 && code <= 90) || (code >= 97 && code <= 122);
  }


  private isValidUsername(name: string): boolean {
    if (!name) return false;

    const trimmed = name.trim();


    if (trimmed.length < 3 || trimmed.length > 40) return false;

    if (!this.isLetter(trimmed[0])) return false;


    for (let i = 0; i < trimmed.length; i++) {
      if (trimmed[i] === ' ') return false;
    }


    return true;
  }


  private isValidEmail(email: string): boolean {
    if (!email) return false;
    const e = email.trim();
    if (e.length < 5) return false;

    for (let i = 0; i < e.length; i++) if (e[i] === ' ') return false;

    const at = e.indexOf('@');
    if (at <= 0) return false;
    if (e.indexOf('@', at + 1) !== -1) return false;

    const domain = e.substring(at + 1);
    if (domain.length < 3) return false;

    const lastDot = domain.lastIndexOf('.');
    if (lastDot <= 0) return false;
    if (lastDot === domain.length - 1) return false;

    const parts = domain.split('.');
    for (const p of parts) if (p.trim().length === 0) return false;

    const tld = domain.substring(lastDot + 1);
    if (tld.length < 2) return false;
    for (let i = 0; i < tld.length; i++) if (!this.isLetter(tld[i])) return false;

    return true;
  }

  private validatePasswordValue(pw: string): string {
    if (!pw || pw.trim().length === 0) return 'Password is required.';
    if (pw.length < 8) return 'Password must be at least 8 characters.';

    let hasUpper = false;
    let hasLower = false;
    let hasDigit = false;
    let hasSpecial = false;

    for (let i = 0; i < pw.length; i++) {
      const ch = pw[i];
      const code = ch.charCodeAt(0);

      if (code >= 65 && code <= 90) hasUpper = true;
      else if (code >= 97 && code <= 122) hasLower = true;
      else if (code >= 48 && code <= 57) hasDigit = true;
      else if (ch !== ' ') hasSpecial = true;
    }

    if (!hasUpper || !hasLower || !hasDigit || !hasSpecial) {
      return `Password must contain:
• At least one uppercase letter (A–Z)
• At least one lowercase letter (a–z)
• At least one numerical digit (0–9)
• At least one special character (e.g., !, @, #, $, %)`
    }

    return '';
  }



  validateUsername(): void {
    const value = this.user.Username?.trim() || '';

    if (!value) {
      this.errors.username = 'Username is required.';
      return;
    }

    if (!this.isValidUsername(value)) {
      this.errors.username =
        'Username must start with a letter and cannot contain spaces. Example: John Doe ';
      return;
    }

    this.errors.username = '';
  }

  validateEmail(): void {
    const value = this.user.Email?.trim() || '';
    if (!value) {
      this.errors.email = 'Email is required.';
      return;
    }

    if (!this.isValidEmail(value)) {
      this.errors.email = 'Enter a valid email like renuka@gmail.com';
      return;
    }

    this.errors.email = '';
  }

  validatePassword(): void {
    this.errors.password = this.validatePasswordValue(this.user.Password || '');


    this.validateConfirmPassword();
  }

  validateConfirmPassword(): void {
    const cp = this.confirmPassword?.trim() || '';
    if (!cp) {
      this.errors.confirmPassword = 'Confirm password is required.';
      return;
    }

    if ((this.user.Password || '') !== this.confirmPassword) {
      this.errors.confirmPassword = 'Password and Confirm Password do not match.';
      return;
    }

    this.errors.confirmPassword = '';
  }

  validateMobile(): void {
    const m = this.user.MobileNumber || '';
    if (!m) {
      this.errors.mobile = 'Mobile number is required.';
      return;
    }

    if (m.length !== 10) {
      this.errors.mobile = 'Please add 10 digit mobile number';
      return;
    }

    this.errors.mobile = '';
  }

  validateRole(): void {
    const r = this.user.UserRole?.trim() || '';
    this.errors.role = r ? '' : 'Role is required.';
  }

  private validateAll(): boolean {
    this.validateUsername();
    this.validateEmail();
    this.validatePassword();
    this.validateConfirmPassword();
    this.validateMobile();
    this.validateRole();

    const anyError =
      this.errors.username || this.errors.email || this.errors.password ||
      this.errors.confirmPassword || this.errors.mobile || this.errors.role;

    return !anyError;
  }

  register(form: NgForm): void {

    const ok = this.validateAll();
    if (!ok) return;

    this.user.Username = this.user.Username.trim();
    this.user.Email = this.user.Email.trim();

    this.authService.register(this.user).subscribe({
      next: () => this.router.navigate(['/login']),
      error: (err) => {
        if (err?.status === 0) {
          alert('Cannot reach server. Please try again.');
        } else if (err?.status === 409) {
          alert('User already exists. Please login instead.');
        } else if (err?.status === 400) {
          alert('Invalid data. Please check your inputs.');
        } else if (err?.status === 500) {
          alert('Something went wrong. Please try again.');
        } else {
          alert('Registration failed. Please try again.');
        }
      }
    });
  }
}



