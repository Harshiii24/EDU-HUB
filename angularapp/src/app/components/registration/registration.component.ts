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
  passwordMismatch: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  register(form: NgForm): void {

    // ✅ Stop submission if form is invalid
    if (form.invalid) {
      return;
    }

    // ✅ Password match validation
    if (this.user.Password !== this.confirmPassword) {
      this.passwordMismatch = true;
      return;
    }

    this.passwordMismatch = false;

    // ✅ Call register API
    this.authService.register(this.user).subscribe({
      next: () => {
        // ✅ After successful registration → go to Login page
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error(err);
        alert(err?.error || 'Registration failed');
      }
    });
  }
}











// import { Component } from '@angular/core';
// import { NgForm } from '@angular/forms';
// import { AuthService } from '../../services/auth.service';
// import { User } from '../../models/user.model';
// import { Router } from '@angular/router';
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

//   constructor(private authService: AuthService, private router:Router) {}

//   register(form: NgForm) {
//     // Stop if required fields are missing
//     if (form.invalid) {
//       return;
//     }

//     // Password match check
//     if (this.user.Password !== this.confirmPassword) {
//       this.passwordMismatch = true;
//       return;
//     }

//     this.passwordMismatch = false;

//     this.authService.register(this.user).subscribe({
//       next: () => 
//       {
//         this.router.navigate(['/login']);
//       },
//       error: err => alert(err.error)
//     });
//   }
// }












// this.authService.register(this.user).subscribe({
//   next: () => {
//     this.router.navigate(['/login']);
//   }
// });
