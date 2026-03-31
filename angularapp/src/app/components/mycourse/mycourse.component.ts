import { Component, OnInit } from '@angular/core';
import { EnrollmentService } from 'src/app/services/enrollment.service';
import { AuthService } from 'src/app/services/auth.service';
import { Enrollment } from 'src/app/models/enrollment.model';

@Component({
  selector: 'app-mycourse',
  templateUrl: './mycourse.component.html',
  styleUrls: ['./mycourse.component.css']
})
export class MycourseComponent implements OnInit {

  enrolledCourses: Enrollment[] = [];
  userId!: number;

  constructor(
    private enrollmentService: EnrollmentService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadUserId();
    this.getMyCourses();
  }

  // ✅ Load userId from BehaviorSubject or localStorage fallback
  loadUserId() {
    this.authService.userId$.subscribe(id => {
      this.userId = id || Number(localStorage.getItem('userId'));
    });
  }

  // ✅ Fetch courses of the logged-in student
  getMyCourses() {
    if (!this.userId) return;

    this.enrollmentService.getEnrollmentsByUserId(this.userId.toString())
      .subscribe({
        next: (res: Enrollment[]) => {
          this.enrolledCourses = res;
        },
        error: () => {
          console.error('Failed to load enrolled courses');
        }
      });
  }
}