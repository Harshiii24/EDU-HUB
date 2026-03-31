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

  // ✅ Replace <workspace-url> with your 8080 URL
  public apiUrl = 'https://<workspace-url>-8080.csb.app';

  // ✅ Stores user role & userId
  userRole$ = new BehaviorSubject<string>('');
  userId$ = new BehaviorSubject<number>(0);

  constructor(private http: HttpClient) {}

  // ✅ REGISTER
  register(user: User): Observable<any> {
    return this.http.post(`${this.apiUrl}/api/register`, user);
  }

  // ✅ LOGIN
  login(loginObj: Login): Observable<any> {
    return this.http.post(`${this.apiUrl}/api/login`, loginObj)
      .pipe(
        tap((response: any) => {
          if (response.token) {
            // ✅ Save token
            localStorage.setItem('authToken', response.token);

            // ✅ Save role
            this.userRole$.next(response.role);
            localStorage.setItem('role', response.role);

            // ✅ Save userId
            this.userId$.next(Number(response.userId));
            localStorage.setItem('userId', response.userId);
          }
        })
      );
  }
}