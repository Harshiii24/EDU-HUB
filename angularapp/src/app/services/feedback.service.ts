// import { Injectable } from '@angular/core';
// import { HttpClient, HttpHeaders } from '@angular/common/http';
// import { Observable } from 'rxjs';
// import { Feedback } from '../models/feedback.model';

// @Injectable({
//   providedIn: 'root'
// })
// export class FeedbackService {


//   public apiUrl = 'https://8080-baacdafcbceeafbfabbfffdeacfefabfc.premiumproject.examly.io/api/';
//   constructor(private http: HttpClient) { }

//   private getAuthHeaders(): HttpHeaders {
//     const token = localStorage.getItem('authToken');
//     return new HttpHeaders({
//       'Authorization': `Bearer ${token}`
//     });
//   }

//   sendFeedback(feedback: Feedback): Observable<any> {
//     console.log(feedback);
//     console.log("added");
//     return this.http.post(
//       `${this.apiUrl}`,
//       feedback,
//       { headers: this.getAuthHeaders() }
//     );
//   }

//   getAllFeedbacksByUserId(userId: string): Observable<Feedback[]> {
//     return this.http.get<Feedback[]>(
//       `${this.apiUrl}/${userId}`,
//       { headers: this.getAuthHeaders() }
//     );
//   }

//   deleteFeedback(feedbackId: string): Observable<void> {
//     return this.http.delete<void>(
//       `${this.apiUrl}/${feedbackId}`,
//       { headers: this.getAuthHeaders() }
//     );
//   }

//   getFeedbacks(): Observable<Feedback[]> {
//     console.log("viewing feedbacks");
//     return this.http.get<Feedback[]>(
//       `${this.apiUrl}`,
//       { headers: this.getAuthHeaders() }
//     );
//   }

//   getUserById(userId: number): Observable<any> {
//     return this.http.get<any>(
//       `${this.apiUrl}/profile/${userId}`,
//       { headers: this.getAuthHeaders() }
//     );
//   }

// }

import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Feedback } from '../models/feedback.model';
 
@Injectable({
  providedIn: 'root'
})
export class FeedbackService {
 
  private apiUrl = 'https://8080-baacdafcbceeafbfabbfffdeacfefabfc.premiumproject.examly.io/api/feedback';
  private baseUrl = 'https://8080-baacdafcbceeafbfabbfffdeacfefabfc.premiumproject.examly.io/api';
 
  constructor(private http: HttpClient) { }
 
  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('authToken');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }
 
  sendFeedback(feedback: Feedback): Observable<any> {
    console.log(feedback);
    console.log("added");
    return this.http.post(
      `${this.apiUrl}`,
      feedback,
      { headers: this.getAuthHeaders() }
    );
  }
 
  getAllFeedbacksByUserId(userId: string): Observable<Feedback[]> {
    return this.http.get<Feedback[]>(
      `${this.apiUrl}/${userId}`,
      { headers: this.getAuthHeaders() }
    );
  }
 
  deleteFeedback(feedbackId: string): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/${feedbackId}`,
      { headers: this.getAuthHeaders() }
    );
  }
 
  getFeedbacks(): Observable<Feedback[]> {
    console.log("viewing feedbacks");
    return this.http.get<Feedback[]>(
      `${this.apiUrl}`,
      { headers: this.getAuthHeaders() }
    );
  }
 
  getUserById(userId: number): Observable<any> {
    return this.http.get<any>(
      `${this.baseUrl}/profile/${userId}`,
      { headers: this.getAuthHeaders() }
    );
  }
 
}
 