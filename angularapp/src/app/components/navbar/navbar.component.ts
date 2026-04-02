import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {

  role: string | null;

  constructor(private router: Router) {
    this.role = localStorage.getItem('role'); // Student / Educator
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}