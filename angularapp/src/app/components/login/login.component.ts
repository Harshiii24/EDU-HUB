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

    this.errorMessage = '';

   
    if (form.invalid) {
      return;
    }

    this.authService.login(this.loginData).subscribe({
      next: () => {
        const role = localStorage.getItem('role');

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

