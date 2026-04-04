import { Component, OnInit } from '@angular/core';
import { EnrollmentService } from 'src/app/services/enrollment.service';
import { AuthService } from 'src/app/services/auth.service';
import { Enrollment } from 'src/app/models/enrollment.model';
import { CourseService } from 'src/app/services/course.service';
import { Course } from 'src/app/models/course.model';

@Component({
  selector: 'app-mycourse',
  templateUrl: './mycourse.component.html',
  styleUrls: ['./mycourse.component.css']
})
export class MycourseComponent implements OnInit {

  enrolledCourses: any[] = [];   // keep any[] for normalized shape
  userId: number = 0;

  loading: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';

  // ✅ CourseId -> Title map (frontend-only)
  private courseTitleMap = new Map<number, string>();

  constructor(
    private enrollmentService: EnrollmentService,
    private authService: AuthService,
    private courseService: CourseService
  ) {}

  ngOnInit(): void {
    // 1) Load courses map first (so title can show)
    this.loadCourseMap();

    // 2) Ensure userId loaded then fetch enrollments
    this.authService.userId$.subscribe(id => {
      this.userId = Number(id || localStorage.getItem('userId') || 0);
      if (this.userId) {
        this.getMyCourses();
      }
    });
  }

  private loadCourseMap(): void {
    this.courseService.getAllCourses().subscribe({
      next: (courses: Course[]) => {
        this.courseTitleMap.clear();
        (courses || []).forEach((c: any) => {
          const id = Number(c?.CourseId ?? c?.courseId ?? 0);
          const title = (c?.Title ?? c?.title ?? c?.CourseName ?? c?.courseName ?? 'N/A').toString();
          if (id) this.courseTitleMap.set(id, title);
        });
      },
      error: () => {
        this.courseTitleMap.clear();
      }
    });
  }

  // ✅ Fetch courses of the logged-in student (Approved only)
  getMyCourses(): void {
    if (!this.userId) return;

    this.loading = true;
    this.errorMessage = '';

    this.enrollmentService.getEnrollmentsByUserId(this.userId.toString())
      .subscribe({
        next: (res: Enrollment[]) => {
          const list: any[] = (res || []) as any[];

          // ✅ normalize + filter approved only
          const normalized = list.map((e: any) => {
            const cid = Number(e?.CourseId ?? e?.courseId ?? 0);

            // status normalize (trim to avoid "Approved " issue)
            const statusRaw = (e?.Status ?? e?.status ?? 'Pending').toString();
            const status = statusRaw.trim(); // keep original casing for UI

            // enrollment date normalize
            const dateRaw = (e?.EnrollmentDate ?? e?.enrollmentDate ?? '').toString();

            return {
              ...e,
              Status: status,
              EnrollmentDate: dateRaw,
              CourseTitle: this.courseTitleMap.get(cid) ?? e?.CourseTitle ?? e?.courseTitle ?? `Course-${cid || 'N/A'}`
            };
          });

          // ✅ show only Approved on "My Courses"
          this.enrolledCourses = normalized.filter(e => {
            const s = (e?.Status ?? e?.status ?? '').toString().trim().toLowerCase();
            return s === 'approved';
          });

          this.loading = false;
        },
        error: () => {
          this.loading = false;
          this.errorMessage = 'Failed to load enrolled courses';
          setTimeout(() => (this.errorMessage = ''), 3000);
        }
      });
  }

  // ✅ Course name helper (now uses normalized CourseTitle)
  getCourseName(item: any): string {
    return (
      item?.CourseTitle ??
      item?.courseTitle ??
      item?.Course?.Title ??
      item?.Course?.title ??
      item?.Course?.CourseName ??
      item?.Course?.courseName ??
      'N/A'
    ).toString();
  }

  // ✅ If backend sends 0001-01-01, show N/A
  getEnrollmentDate(item: any): any {
    const raw = (item?.EnrollmentDate ?? item?.enrollmentDate ?? '').toString();
    if (!raw) return null;

    const d = new Date(raw);
    // DateTime default check (Year 1)
    if (!isFinite(d.getTime()) || d.getFullYear() === 1) return null;

    return d;
  }

  getStatus(item: any): string {
    return (item?.Status ?? item?.status ?? 'Pending').toString().trim();
  }

  unenroll(item: any): void {
    const enrollmentId = Number(item?.EnrollmentId ?? item?.enrollmentId ?? 0);
    if (!enrollmentId) return;
  
    // ✅ 1) Optimistic UI remove (instant)
    const previous = [...this.enrolledCourses];
    this.enrolledCourses = this.enrolledCourses.filter((e: any) => {
      const id = Number(e?.EnrollmentId ?? e?.enrollmentId ?? 0);
      return id !== enrollmentId;
    });
  
    // ✅ 2) Show success message immediately
    this.successMessage = 'Unenrolled successfully';
    this.errorMessage = '';
    setTimeout(() => (this.successMessage = ''), 2000);
  
    // ✅ 3) Call API
    this.enrollmentService.unenrollCourse(String(enrollmentId)).subscribe({
      next: () => {
        // optional: nothing needed, UI already updated
      },
      error: (err) => {
        // ✅ If backend failed, rollback UI and show error
        this.enrolledCourses = previous;
        this.successMessage = '';
        this.errorMessage = 'Failed to unenroll';
        setTimeout(() => (this.errorMessage = ''), 3000);
        console.error('Unenroll error:', err);
      }
    });
  }
  

  getStatusClass(item: any): string {
    const s = this.getStatus(item).toLowerCase();
    if (s === 'approved') return 'status approved';
    if (s === 'rejected') return 'status rejected';
    return 'status pending';
  }
}