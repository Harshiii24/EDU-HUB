import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Login } from 'src/app/models/login.model';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  loginData: Login = new Login();
  errorMessage = '';
  showPassword: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  
togglePassword(): void {
  this.showPassword = !this.showPassword;
}


  onLogin(form: any): void {

    if (form.invalid) {
      return;
    }
  

    this.authService.login(this.loginData).subscribe({
      next: () => {

        //  Get role stored by AuthService
        const role = localStorage.getItem('role');

        //  Redirect based on role
        if (role === 'Student') {
          this.router.navigate(['/student/dashboard']);
        } 
        else if (role === 'Educator') {
          this.router.navigate(['/educator/dashboard']);
        } 
        else {
          // fallback
          this.router.navigate(['/home']);
        }
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Invalid credentials';
      }
    });
  }
}













// import { Component } from '@angular/core';
// import { Router } from '@angular/router';
// import { Login } from 'src/app/models/login.model';
// import { AuthService } from 'src/app/services/auth.service';

// @Component({
//   selector: 'app-login',
//   templateUrl: './login.component.html',
//   styleUrls: ['./login.component.css']
// })
// export class LoginComponent {

//   loginData: Login = new Login();
//   errorMessage = '';

//   constructor(
//     private authService: AuthService,
//     private router: Router
//   ) {}

//   onLogin(form: any) {

//     if (form.invalid) {
//       return;
//     }

//     // FRONTEND → BACKEND CALL
//     this.authService.login(this.loginData).subscribe({
//       next: (res) => {
//         // Login successful
//         this.router.navigate(['/']);
//       },
//       error: (err) => {
//         //  Login failed
//         this.errorMessage = err.error?.message || 'Invalid credentials';
//       }
//     });
//   }
// }