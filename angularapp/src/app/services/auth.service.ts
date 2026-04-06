import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { User } from '../models/user.model';
import { Login } from '../models/login.model';
import { jwtDecode } from 'jwt-decode';
// import { Login } from '../models/login.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  
  public apiUrl = 'https://8080-dbdedceababaebceeafbfabbfffdeacfefabfc.premiumproject.examly.io';

  userRole$ = new BehaviorSubject<string>('');
  userId$ = new BehaviorSubject<number>(0);

  constructor(private http: HttpClient) {}

  register(user: User): Observable<any> {
    console.log(user.UserRole);
    return this.http.post(`${this.apiUrl}/api/register`, user);
  }

 
  login(loginObj: Login): Observable<any> {
    return this.http.post(`${this.apiUrl}/api/login`, loginObj)
      .pipe(
        tap((response: any) => {
          if (response.token) {
       
            localStorage.setItem('authToken', response.token);

            const decoded = jwtDecode<payload>(response.token);

            localStorage.setItem('role',decoded.role);
            localStorage.setItem('userId',decoded.userId);
          }
        })
      );
  }
}

export interface payload{
  role?: string ;
  userId?:string;
}