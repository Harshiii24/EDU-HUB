import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { User } from '../models/user.model';
import { Login } from '../models/login.model';
// import { Login } from '../models/login.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  
  public apiUrl = 'https://8080-dedacfebbeeafbfabbfffdeacfefabfc.premiumproject.examly.io';

  userRole$ = new BehaviorSubject<string>('');
  userId$ = new BehaviorSubject<number>(0);

  constructor(private http: HttpClient) {}

  register(user: User): Observable<any> {
    return this.http.post(`${this.apiUrl}/api/register`, user);
  }

 
  login(loginObj: Login): Observable<any> {
    return this.http.post(`${this.apiUrl}/api/login`, loginObj)
      .pipe(
        tap((response: any) => {
          if (response.token) {
       
            localStorage.setItem('authToken', response.token);

            this.userRole$.next(response.role);
            localStorage.setItem('role', response.role);

            this.userId$.next(Number(response.userId));
            localStorage.setItem('userId', response.userId);
          }
        })
      );
  }
}