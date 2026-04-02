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

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onLogin(form: any) {

    if (form.invalid) {
      return;
    }

    // FRONTEND → BACKEND CALL
    this.authService.login(this.loginData).subscribe({
      next: (res) => {
        // Login successful
        this.router.navigate(['/home']);
      },
      error: (err) => {
        //  Login failed
        this.errorMessage = err.error?.message || 'Invalid credentials';
      }
    });
  }
}