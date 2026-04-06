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

  constructor(private authService: AuthService, private router: Router) {}

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPassword(): void {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  // Block copy/paste in password fields
  preventCopyPaste(event: ClipboardEvent): void {
    event.preventDefault();
  }

  // Allow only numbers while typing phone
  allowOnlyNumbers(event: KeyboardEvent): void {
    const allowed = ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab'];
    if (allowed.includes(event.key)) return;

    if (event.key < '0' || event.key > '9') event.preventDefault();
  }

  // Keep only digits + live validate length
  onMobileInput(value: string): void {
    let digits = '';
    for (let i = 0; i < value.length; i++) {
      const ch = value[i];
      if (ch >= '0' && ch <= '9') digits += ch;
    }

    if (digits.length > 10) digits = digits.substring(0, 10);
    this.user.MobileNumber = digits;

    //  live validation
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

  // Username: only letters + single spaces, like "John Doe"
  private isValidUsername(name: string): boolean {
    if (!name) return false;
  
    // Reject any leading/trailing spaces early
    const trimmed = name.trim();
  
    // length check
    if (trimmed.length < 3 || trimmed.length > 40) return false;
  
    // must start with a letter
    if (!this.isLetter(trimmed[0])) return false;
  
    // no spaces anywhere in the username
    for (let i = 0; i < trimmed.length; i++) {
      if (trimmed[i] === ' ') return false;
    }
  
    // allow anything after first character (digits/special chars etc.)
    return true;
  }


  // Strict email validation (no regex)
  private isValidEmail(email: string): boolean {
    if (!email) return false;
    const e = email.trim();
    if (e.length < 5) return false;

    // no spaces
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

  // Password rules (no regex)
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

  // -------------------------
  // LIVE FIELD VALIDATORS
  // -------------------------

  validateUsername(): void {
    const value = this.user.Username?.trim() || '';
  
    if (!value) {
      this.errors.username = 'Username is required.';
      return;
    }
  
    //  WRITE YOUR CODE HERE 👇
    if (!this.isValidUsername(value)) {
      this.errors.username =
        'Username must start with a letter and cannot contain spaces. Example: John Doe ';
      return;
    }
  
    //  if valid, clear error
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

    // also re-check confirm password if user changes password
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

  // validate all fields on submit too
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
    // run full validation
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




///working////

// import { Component } from '@angular/core';
// import { NgForm } from '@angular/forms';
// import { Router } from '@angular/router';
// import { AuthService } from '../../services/auth.service';
// import { User } from '../../models/user.model';

// @Component({
//   selector: 'app-registration',
//   templateUrl: './registration.component.html',
//   styleUrls: ['./registration.component.css']
// })
// export class RegistrationComponent {

//   user: User = {
//     Username: '',
//     Email: '',
//     Password: '',
//     MobileNumber: '',
//     UserRole: ''
//   };

//   confirmPassword: string = '';

//   showPassword: boolean = false;
//   showConfirmPassword: boolean = false;

//   // ✅ Only one error message per field
//   errors = {
//     username: '',
//     email: '',
//     password: '',
//     confirmPassword: '',
//     mobile: '',
//     role: ''
//   };

//   constructor(private authService: AuthService, private router: Router) {}

//   togglePassword(): void {
//     this.showPassword = !this.showPassword;
//   }

//   toggleConfirmPassword(): void {
//     this.showConfirmPassword = !this.showConfirmPassword;
//   }

//   // ✅ Block copy/paste in password fields
//   preventCopyPaste(event: ClipboardEvent): void {
//     event.preventDefault();
//   }

//   // ✅ Allow only numbers while typing phone
//   allowOnlyNumbers(event: KeyboardEvent): void {
//     const allowed = ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab'];
//     if (allowed.includes(event.key)) return;

//     if (event.key < '0' || event.key > '9') {
//       event.preventDefault();
//     }
//   }

//   // ✅ Keep only digits, and track if user tried to type > 10
//   onMobileInput(value: string): void {
//     let digits = '';
//     for (let i = 0; i < value.length; i++) {
//       const ch = value[i];
//       if (ch >= '0' && ch <= '9') digits += ch;
//     }

//     // if more than 10 digits typed/pasted, show message
//     if (digits.length > 10) {
//       this.errors.mobile = 'Please add 10 digit mobile number';
//       digits = digits.substring(0, 10);
//     } else {
//       // clear only the "too long" message while typing (final check happens on submit)
//       if (this.errors.mobile === 'Please add 10 digit mobile number') {
//         this.errors.mobile = '';
//       }
//     }

//     this.user.MobileNumber = digits;
//   }

//   private clearErrors(): void {
//     this.errors.username = '';
//     this.errors.email = '';
//     this.errors.password = '';
//     this.errors.confirmPassword = '';
//     this.errors.mobile = '';
//     this.errors.role = '';
//   }

//   private isLetter(ch: string): boolean {
//     const code = ch.charCodeAt(0);
//     return (code >= 65 && code <= 90) || (code >= 97 && code <= 122);
//   }

//   // ✅ Strict email validation without regex
//   private isValidEmail(email: string): boolean {
//     if (!email) return false;

//     const e = email.trim();
//     if (e.length < 5) return false;

//     // no spaces
//     for (let i = 0; i < e.length; i++) {
//       if (e[i] === ' ') return false;
//     }

//     const at = e.indexOf('@');
//     if (at <= 0) return false;                // must have something before @
//     if (e.indexOf('@', at + 1) !== -1) return false; // only one @

//     const domain = e.substring(at + 1);
//     if (domain.length < 3) return false;

//     const lastDot = domain.lastIndexOf('.');
//     if (lastDot <= 0) return false;                 // dot can't be first
//     if (lastDot === domain.length - 1) return false; // dot can't be last

//     // domain parts not empty
//     const parts = domain.split('.');
//     for (const p of parts) {
//       if (p.trim().length === 0) return false;
//     }

//     // TLD at least 2 letters
//     const tld = domain.substring(lastDot + 1);
//     if (tld.length < 2) return false;
//     for (let i = 0; i < tld.length; i++) {
//       if (!this.isLetter(tld[i])) return false;
//     }

//     return true;
//   }

//   // ✅ Password rules (NO regex)
//   // Shows EXACT message you want under password only.
//   private validatePassword(pw: string): string {
//     if (!pw || pw.trim().length === 0) return 'Password is required.';
//     if (pw.length < 8) return 'Password must be at least 8 characters.';

//     let hasUpper = false;
//     let hasLower = false;
//     let hasDigit = false;
//     let hasSpecial = false;

//     for (let i = 0; i < pw.length; i++) {
//       const ch = pw[i];
//       const code = ch.charCodeAt(0);

//       if (code >= 65 && code <= 90) hasUpper = true;          // A-Z
//       else if (code >= 97 && code <= 122) hasLower = true;    // a-z
//       else if (code >= 48 && code <= 57) hasDigit = true;     // 0-9
//       else if (ch !== ' ') hasSpecial = true;                 // special, not space
//     }

//     // ✅ If any rule missing, show the exact requirement message
//     if (!hasUpper || !hasLower || !hasDigit || !hasSpecial) {
//       return `Password must contain:
// • At least one uppercase letter (A–Z)
// • At least one lowercase letter (a–z)
// • At least one numerical digit (0–9)
// • At least one special character (e.g., !, @, #, $, %)`;
//     }

//     return '';
//   }

//   private validateRegistration(form: NgForm): boolean {
//     this.clearErrors();

//     // Mark controls touched so required/minlength messages can show if you add them
//     Object.values(form.controls).forEach(c => c.markAsTouched());

//     // ✅ Email validation with example
//     if (!this.user.Email || this.user.Email.trim().length === 0) {
//       this.errors.email = 'Email is required.';
//     } else if (!this.isValidEmail(this.user.Email)) {
//       this.errors.email = 'Enter a valid email like renuka@gmail.com';
//     }

//     // ✅ Password validation ONLY under password
//     const pwErr = this.validatePassword(this.user.Password);
//     if (pwErr) this.errors.password = pwErr;

//     // ✅ Confirm password: ONLY mismatch / required message
//     if (!this.confirmPassword || this.confirmPassword.trim().length === 0) {
//       this.errors.confirmPassword = 'Confirm password is required.';
//     } else if (this.user.Password !== this.confirmPassword) {
//       this.errors.confirmPassword = 'Password and Confirm Password do not match.';
//     }

//     // ✅ Mobile: must be EXACT 10 digits
//     if (!this.user.MobileNumber || this.user.MobileNumber.length === 0) {
//       this.errors.mobile = 'Mobile number is required.';
//     } else if (this.user.MobileNumber.length !== 10) {
//       this.errors.mobile = 'Please add 10 digit mobile number';
//     }

//     // ✅ Username required
//     if (!this.user.Username || this.user.Username.trim().length === 0) {
//       this.errors.username = 'Username is required.';
//     }

//     // ✅ Role required
//     if (!this.user.UserRole || this.user.UserRole.trim().length === 0) {
//       this.errors.role = 'Role is required.';
//     }

//     const anyError =
//       this.errors.username || this.errors.email || this.errors.password ||
//       this.errors.confirmPassword || this.errors.mobile || this.errors.role;

//     return !anyError;
//   }

//   register(form: NgForm): void {
//     const isValid = this.validateRegistration(form);
//     if (!isValid) return;

//     // Clean data before sending
//     this.user.Username = this.user.Username.trim();
//     this.user.Email = this.user.Email.trim().toLowerCase();

//     this.authService.register(this.user).subscribe({
//       next: () => this.router.navigate(['/login']),
//       error: (err) => {
//         console.error(err);
//         // Better error display than [object ProgressEvent]
//         if (err?.status === 0) {
//           alert('Cannot reach server. Please check backend running / CORS / API URL.');
//         } else {
//           alert(err?.error?.message || err?.error || 'Registration failed');
//         }
//       }
//     });
//   }
// }













// import { Component } from '@angular/core';
// import { NgForm } from '@angular/forms';
// import { Router } from '@angular/router';
// import { AuthService } from '../../services/auth.service';
// import { User } from '../../models/user.model';

// @Component({
//   selector: 'app-registration',
//   templateUrl: './registration.component.html',
//   styleUrls: ['./registration.component.css']
// })
// export class RegistrationComponent {

//   user: User = {
//     Username: '',
//     Email: '',
//     Password: '',
//     MobileNumber: '',
//     UserRole: ''
//   };

//   confirmPassword: string = '';

//   showPassword: boolean = false;
//   showConfirmPassword: boolean = false;

//   // ✅ Show custom messages here
//   errors = {
//     username: '',
//     email: '',
//     password: '',
//     confirmPassword: '',
//     mobile: '',
//     role: ''
//   };

//   constructor(private authService: AuthService, private router: Router) {}

//   togglePassword(): void {
//     this.showPassword = !this.showPassword;
//   }

//   toggleConfirmPassword(): void {
//     this.showConfirmPassword = !this.showConfirmPassword;
//   }

//   // ✅ Block copy/paste in password fields
//   preventCopyPaste(event: ClipboardEvent): void {
//     event.preventDefault();
//   }

//   // ✅ Allow only digits while typing phone
//   allowOnlyNumbers(event: KeyboardEvent): void {
//     const allowed = ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab'];
//     if (allowed.includes(event.key)) return;

//     if (event.key < '0' || event.key > '9') {
//       event.preventDefault();
//     }
//   }

//   // ✅ If user pastes, keep only digits (NO regex)
//   onMobileInput(value: string): void {
//     let digits = '';
//     for (let i = 0; i < value.length; i++) {
//       const ch = value[i];
//       if (ch >= '0' && ch <= '9') digits += ch;
//     }
//     if (digits.length > 10) digits = digits.substring(0, 10);
//     this.user.MobileNumber = digits;
//   }

//   private clearErrors(): void {
//     this.errors.username = '';
//     this.errors.email = '';
//     this.errors.password = '';
//     this.errors.confirmPassword = '';
//     this.errors.mobile = '';
//     this.errors.role = '';
//   }

//   private isLetter(ch: string): boolean {
//     const code = ch.charCodeAt(0);
//     return (code >= 65 && code <= 90) || (code >= 97 && code <= 122);
//   }

//   // ✅ Username: letters + single spaces only (proper name)
//   private isValidName(name: string): boolean {
//     if (!name) return false;

//     const trimmed = name.trim();
//     if (trimmed.length < 3 || trimmed.length > 40) return false;
//     if (!this.isLetter(trimmed[0])) return false;

//     let prevWasSpace = false;

//     for (let i = 0; i < trimmed.length; i++) {
//       const ch = trimmed[i];

//       if (ch === ' ') {
//         if (prevWasSpace) return false; // no double spaces
//         prevWasSpace = true;
//         continue;
//       }

//       if (!this.isLetter(ch)) return false;
//       prevWasSpace = false;
//     }

//     return trimmed[trimmed.length - 1] !== ' ';
//   }

//   // ✅ Email: strict validation (NO regex)
//   private isValidEmail(email: string): boolean {
//     if (!email) return false;

//     const e = email.trim();
//     if (e.length < 5) return false;

//     // no spaces
//     for (let i = 0; i < e.length; i++) {
//       if (e[i] === ' ') return false;
//     }

//     const at = e.indexOf('@');
//     if (at <= 0) return false; // must have something before @

//     // exactly one @
//     if (e.indexOf('@', at + 1) !== -1) return false;

//     const domain = e.substring(at + 1);
//     if (domain.length < 3) return false;

//     const lastDot = domain.lastIndexOf('.');
//     if (lastDot <= 0) return false;                 // dot cannot be first
//     if (lastDot === domain.length - 1) return false; // dot cannot be last

//     // domain parts cannot be empty
//     const parts = domain.split('.');
//     for (const p of parts) {
//       if (p.trim().length === 0) return false;
//     }

//     // tld must be at least 2 letters
//     const tld = domain.substring(lastDot + 1);
//     if (tld.length < 2) return false;
//     for (let i = 0; i < tld.length; i++) {
//       if (!this.isLetter(tld[i])) return false;
//     }

//     return true;
//   }

//   // ✅ Password: min 8 + uppercase + lowercase + number + special (NO regex)
//   private validatePassword(pw: string): string {
//     if (!pw || pw.trim().length === 0) return 'Password is required.';
//     if (pw.length < 8) return 'Password must be at least 8 characters.';

//     let hasUpper = false;
//     let hasLower = false;
//     let hasDigit = false;
//     let hasSpecial = false;

//     for (let i = 0; i < pw.length; i++) {
//       const ch = pw[i];
//       const code = ch.charCodeAt(0);

//       if (code >= 65 && code <= 90) hasUpper = true;
//       else if (code >= 97 && code <= 122) hasLower = true;
//       else if (code >= 48 && code <= 57) hasDigit = true;
//       else if (ch !== ' ') hasSpecial = true; // space not allowed as special
//     }

//     const missing: string[] = [];
//     if (!hasUpper) missing.push('1 uppercase (A-Z)');
//     if (!hasLower) missing.push('1 lowercase (a-z)');
//     if (!hasDigit) missing.push('1 number (0-9)');
//     if (!hasSpecial) missing.push('1 special (@, #, ! etc.)');

//     if (missing.length > 0) {
//       return 'Password must contain: ' + missing.join(', ') + '.';
//     }

//     return '';
//   }

//   private validateRegistration(form: NgForm): boolean {
//     this.clearErrors();
//     Object.values(form.controls).forEach(c => c.markAsTouched());

//     // Username
//     if (!this.isValidName(this.user.Username)) {
//       this.errors.username = 'Enter a valid name (letters and spaces only). Example: Renuka Vipat';
//     }

//     // Email
//     if (!this.user.Email || this.user.Email.trim().length === 0) {
//       this.errors.email = 'Email is required.';
//     } else if (!this.isValidEmail(this.user.Email)) {
//       this.errors.email = 'Enter a valid email like renuka@gmail.com';
//     }

//     // Mobile
//     if (!this.user.MobileNumber || this.user.MobileNumber.length === 0) {
//       this.errors.mobile = 'Mobile number is required.';
//     } else if (this.user.MobileNumber.length !== 10) {
//       this.errors.mobile = 'Mobile number must be exactly 10 digits.';
//     }

//     // Role
//     if (!this.user.UserRole || this.user.UserRole.trim().length === 0) {
//       this.errors.role = 'Role is required.';
//     }

//     // Password
//     const pwErr = this.validatePassword(this.user.Password);
//     if (pwErr) this.errors.password = pwErr;

//     // Confirm Password
//     if (!this.confirmPassword || this.confirmPassword.trim().length === 0) {
//       this.errors.confirmPassword = 'Confirm password is required.';
//     } else if (this.user.Password !== this.confirmPassword) {
//       this.errors.confirmPassword = 'Password and Confirm Password do not match.';
//     }

//     const anyError =
//       this.errors.username || this.errors.email || this.errors.password ||
//       this.errors.confirmPassword || this.errors.mobile || this.errors.role;

//     return !anyError;
//   }

//   register(form: NgForm): void {
//     const isValid = this.validateRegistration(form);

//     // extra safety
//     if (!isValid || form.invalid) return;

//     this.user.Username = this.user.Username.trim();
//     this.user.Email = this.user.Email.trim().toLowerCase();

//     this.authService.register(this.user).subscribe({
//       next: () => this.router.navigate(['/login']),
//       error: (err) => {
//         console.error(err);
//         alert(err?.error || 'Registration failed');
//       }
//     });
//   }
// }




// import { Component } from '@angular/core';
// import { NgForm } from '@angular/forms';
// import { Router } from '@angular/router';
// import { AuthService } from '../../services/auth.service';
// import { User } from '../../models/user.model';

// @Component({
//   selector: 'app-registration',
//   templateUrl: './registration.component.html',
//   styleUrls: ['./registration.component.css']
// })
// export class RegistrationComponent {

//   user: User = {
//     Username: '',
//     Email: '',
//     Password: '',
//     MobileNumber: '',
//     UserRole: ''
//   };

//   confirmPassword: string = '';
//   passwordMismatch: boolean = false;

//   showPassword: boolean = false;
//   showConfirmPassword: boolean = false;
  

//   constructor(
//     private authService: AuthService,
//     private router: Router
//   ) {}

    

//   togglePassword(): void {
//     this.showPassword = !this.showPassword;
//   }
  
//   toggleConfirmPassword(): void {
//     this.showConfirmPassword = !this.showConfirmPassword;
//   }
  

//   register(form: NgForm): void {

//     //  Stop submission if form is invalid
//     if (form.invalid) {
//       return;
//     }

//     // Password match validation
//     if (this.user.Password !== this.confirmPassword) {
//       this.passwordMismatch = true;
//       return;
//     }

//     this.passwordMismatch = false;

//     //  Call register API
//     this.authService.register(this.user).subscribe({
//       next: () => {
//         //  After successful registration → go to Login page
//         this.router.navigate(['/login']);
//       },
//       error: (err) => {
//         console.error(err);
//         alert(err?.error || 'Registration failed');
//       }
//     });
//   }
// }



