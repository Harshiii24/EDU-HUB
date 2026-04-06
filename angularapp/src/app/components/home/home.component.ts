import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  isLoggedIn = false;
  role: string | null = '';

  ngOnInit(): void {
    // const token = localStorage.getItem('authToken');
    // this.isLoggedIn = !!token;
    // this.role = localStorage.getItem('role');


    const token = localStorage.getItem('authToken');
    const role = localStorage.getItem('role');
  
    //  Both must exist together, otherwise treat as logged out
    this.isLoggedIn = !!token && !!role;
    this.role = role;
  }
}
