import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Enrollment } from '../models/enrollment.model';

@Injectable({
  providedIn: 'root'
})
export class EnrollmentService {

  // ✅ Replace <workspace-url> with your 8080 URL
  public apiUrl = 'https://<workspace-url>-8080.csb.app';

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('authToken');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  // ✅ 1. Get all enrollments (Educator + Student)
  getAllEnrollments(): Observable<Enrollment[]> {
    return this.http.get<Enrollment[]>(`${this.apiUrl}/api/enrollment`, {
      headers: this.getAuthHeaders()
    });
  }

  // ✅ 2. Enroll a student in a course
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

  // ✅ 3. Update enrollment status
  updateEnrollmentStatus(id: string, enrollment: Enrollment): Observable<Enrollment> {
    return this.http.put<Enrollment>(`${this.apiUrl}/api/enrollment/${id}`, enrollment, {
      headers: this.getAuthHeaders()
    });
  }

  // ✅ 4. Unenroll a student from course
  unenrollCourse(enrollmentId: string): Observable<Enrollment> {
    return this.http.delete<Enrollment>(`${this.apiUrl}/api/enrollment/${enrollmentId}`, {
      headers: this.getAuthHeaders()
    });
  }

  // ✅ 5. Get enrollments by user ID
  getEnrollmentsByUserId(userId: string): Observable<Enrollment[]> {
    return this.http.get<Enrollment[]>(`${this.apiUrl}/api/enrollment/user/${userId}`, {
      headers: this.getAuthHeaders()
    });
  }

  // ✅ 6. Get enrollments by course ID
  getEnrollmentsByCourseId(courseId: string): Observable<Enrollment[]> {
    return this.http.get<Enrollment[]>(`${this.apiUrl}/api/enrollment/course/${courseId}`, {
      headers: this.getAuthHeaders()
    });
  }
}