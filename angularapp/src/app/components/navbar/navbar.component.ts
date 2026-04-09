import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {

  isLoggedIn = false;
  role: string | null = null;

  isLoginPage = false;
  isRegisterPage = false;

  constructor(private router: Router) { }

  ngOnInit(): void {
    this.syncState();

    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.syncState();
      }
    });
  }

  private syncState(): void {
    this.isLoggedIn = !!localStorage.getItem('authToken');
    this.role = localStorage.getItem('role');

    const url = this.router.url;
    this.isLoginPage = url === '/login';
    this.isRegisterPage = url === '/register';
  }


  showLogoutModal: boolean = false;

  logout(): void {
    this.showLogoutModal = true;
  }

  confirmLogout(): void {
    this.showLogoutModal = false;
    localStorage.clear();
    this.isLoggedIn = false;
    this.role = null;
    this.router.navigate(['/login']);
  }

  cancelLogout(): void {
    this.showLogoutModal = false;
  }
}