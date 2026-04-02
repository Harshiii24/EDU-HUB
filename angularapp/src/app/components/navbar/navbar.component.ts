import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {

  isLoggedIn = false;
  isLoginPage = false;
  isRegisterPage = false;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.checkAuthAndRoute();

    // Listen to route changes
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.checkAuthAndRoute();
      }
    });
  }

  checkAuthAndRoute() {
    const token = localStorage.getItem('authToken');
    this.isLoggedIn = !!token;

    const currentUrl = this.router.url;
    this.isLoginPage = currentUrl === '/login';
    this.isRegisterPage = currentUrl === '/register';
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}















// import { Component } from '@angular/core';
// import { Router } from '@angular/router';

// @Component({
//   selector: 'app-navbar',
//   templateUrl: './navbar.component.html',
//   styleUrls: ['./navbar.component.css']
// })
// export class NavbarComponent {

//   role: string | null;

//   constructor(private router: Router) {
//     this.role = localStorage.getItem('role'); // Student / Educator
//   }

//   logout() {
//     localStorage.clear();
//     this.router.navigate(['/login']);
//   }
// }