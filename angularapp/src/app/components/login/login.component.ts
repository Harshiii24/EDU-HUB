import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Login } from '../../models/login.model';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  loginData: Login = {
    Email: '',
    Password: ''
  };

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  login(form: NgForm) {
    if (form.invalid) {
      return;
    }

    this.authService.login(this.loginData).subscribe({
      next: (res) => {
        // Assume token & role stored in AuthService
        this.router.navigate(['/adminNav']);
      },
      error: err => alert(err.error)
    });
  }
}