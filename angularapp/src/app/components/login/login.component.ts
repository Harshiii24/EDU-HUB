import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { NgForm } from '@angular/forms';
import { Login } from 'src/app/models/login.model';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  loginData: Login = new Login();
  errorMessage: string = '';
  showPassword: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  
  preventCopyPaste(event: ClipboardEvent): void {
    event.preventDefault();
  }

  preventContextMenu(event: MouseEvent): void {
    event.preventDefault();
  }

  
preventDrop(event: DragEvent): void {
  event.preventDefault();
}



  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  onLogin(form: NgForm): void {

    // Clear any previous error on every submit
    this.errorMessage = '';

    // If invalid just stop (but no field messages)
    if (form.invalid) {
      return;
    }

    this.authService.login(this.loginData).subscribe({
      next: () => {
        const role = localStorage.getItem('role');

        //  Keep your role routing (you can customize later)
        if (role === 'Student') {
          this.router.navigate(['/home']);
        } else if (role === 'Educator') {
          this.router.navigate(['/home']);
        } else {
          this.router.navigate(['/home']);
        }
      },
      error: () => {
        this.errorMessage = 'Invalid email or password';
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
//   showPassword: boolean = false;

//   constructor(
//     private authService: AuthService,
//     private router: Router
//   ) {}

  
// togglePassword(): void {
//   this.showPassword = !this.showPassword;
// }


//   onLogin(form: any): void {

//     if (form.invalid) {
//       return;
//     }
  

//     this.authService.login(this.loginData).subscribe({
//       next: () => {

//         //  Get role stored by AuthService
//         const role = localStorage.getItem('role');

//         //  Redirect based on role
//         if (role === 'Student') {
//           this.router.navigate(['/home']);
//         } 
//         else if (role === 'Educator') {
//           this.router.navigate(['/home']);
//         } 
//         else {
//           // fallback
//           this.router.navigate(['/home']);
//         }
//       },
//       error: (err) => {
//         this.errorMessage = err.error?.message || 'Invalid credentials';
//       }
//     });
//   }
// }












