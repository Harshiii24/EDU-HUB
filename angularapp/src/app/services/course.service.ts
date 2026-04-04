import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Course } from '../models/course.model';  

@Injectable({
  providedIn: 'root',
})
export class CourseService {

  //  Replace with your workspace URL running on port 8080
  public apiUrl = 'https://8080-aeadaededdcdeeafbfabbfffdeacfefabfc.premiumproject.examly.io';

  constructor(private http: HttpClient) {}

  //  Helper method to generate Authorization headers
  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('authToken'); // Assumes token stored in localStorage
    return new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  // 1. Get all courses
  getAllCourses(): Observable<Course[]> {
    const headers = this.getAuthHeaders();
    return this.http.get<Course[]>(`${this.apiUrl}/api/course`, { headers });
  }

  //  2. Get course by ID
  getCourseById(id: number): Observable<Course> {
    const headers = this.getAuthHeaders();
    return this.http.get<Course>(`${this.apiUrl}/api/course/${id}`, { headers });
  }

  //  3. Add a new course
  addCourse(requestObject: Course): Observable<Course> {
    const headers = this.getAuthHeaders();
    return this.http.post<Course>(`${this.apiUrl}/api/course`, requestObject, { headers });
  }

  //  4. Update an existing course
  updateCourse(id: number, requestObject: Course): Observable<Course> {
    const headers = this.getAuthHeaders();
    return this.http.put<Course>(`${this.apiUrl}/api/course/${id}`, requestObject, { headers });
  }

  //  5. Delete a course
  deleteCourse(courseId: number): Observable<void> {
    const headers = this.getAuthHeaders();
    return this.http.delete<void>(`${this.apiUrl}/api/course/${courseId}`, { headers });
  }
}