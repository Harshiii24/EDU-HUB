import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-usernav',
  templateUrl: './usernav.component.html',
  styleUrls: ['./usernav.component.css']
})
export class UsernavComponent {

  role: string | null;

  constructor(private router: Router) {
    this.role = localStorage.getItem('UserRole'); // Student / Educator
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
    // this.router.navigateByUrl('/home', { replaceUrl: true });

  }
}