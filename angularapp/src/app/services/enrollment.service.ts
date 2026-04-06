import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Enrollment } from '../models/enrollment.model';

@Injectable({
  providedIn: 'root'
})
export class EnrollmentService {

  
  
  public apiUrl = 'https://8080-dbdedceababaebceeafbfabbfffdeacfefabfc.premiumproject.examly.io';
  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('authToken');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  
  getAllEnrollments(): Observable<Enrollment[]> {
    return this.http.get<Enrollment[]>(`${this.apiUrl}/api/enrollment`, {
      headers: this.getAuthHeaders()
    });
  }

  enrollCourse(courseId: string, userId: string): Observable<Enrollment[]> {
    const payload = {
      CourseId: Number(courseId),
      UserId: Number(userId),
      EnrollmentDate: new Date().toISOString(),
      Status: "Pending"
    };

    return this.http.post<Enrollment[]>(`${this.apiUrl}/api/enrollment`, payload, {
      headers: this.getAuthHeaders()
    });
  }

  updateEnrollmentStatus(id: string, enrollment: Enrollment): Observable<Enrollment> {
    return this.http.put<Enrollment>(`${this.apiUrl}/api/enrollment/${id}`, enrollment, {
      headers: this.getAuthHeaders()
    });
  }

 
unenrollCourse(enrollmentId: string): Observable<string> {
  return this.http.delete(`${this.apiUrl}/api/Enrollment/${enrollmentId}`, {
    headers: this.getAuthHeaders(),
    responseType: 'text'   // ✅ IMPORTANT: backend returns text, not JSON
  });
}


  getEnrollmentsByUserId(userId: string): Observable<Enrollment[]> {
    return this.http.get<Enrollment[]>(`${this.apiUrl}/api/enrollment/user/${userId}`, {
      headers: this.getAuthHeaders()
    });
  }

  getEnrollmentsByCourseId(courseId: string): Observable<Enrollment[]> {
    return this.http.get<Enrollment[]>(`${this.apiUrl}/api/enrollment/course/${courseId}`, {
      headers: this.getAuthHeaders()
    });
  }
}