import { Component, OnInit } from '@angular/core';
import { EnrollmentService } from 'src/app/services/enrollment.service';
import { AuthService } from 'src/app/services/auth.service';
import { Enrollment } from 'src/app/models/enrollment.model';
import { CourseService } from 'src/app/services/course.service';
import { Course } from 'src/app/models/course.model';
import { distinctUntilChanged, take } from 'rxjs/operators';

@Component({
  selector: 'app-mycourse',
  templateUrl: './mycourse.component.html',
  styleUrls: ['./mycourse.component.css']
})
export class MycourseComponent implements OnInit {

  enrolledCourses: any[] = [];
  userId: number = 0;

  loading: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';

  private courseTitleMap = new Map<number, string>();

  showConfirmModal: boolean = false;
  selectedItem: any = null;

  constructor(
    private enrollmentService: EnrollmentService,
    private authService: AuthService,
    private courseService: CourseService
  ) {}

  ngOnInit(): void {
    this.loadCourseMap();

    this.authService.userId$
      .pipe(distinctUntilChanged(), take(1))
      .subscribe(id => {
        this.userId = Number(id || localStorage.getItem('userId') || 0);
        if (this.userId) this.getMyCourses();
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
      error: () => this.courseTitleMap.clear()
    });
  }

  getMyCourses(): void {
    if (!this.userId) return;

    this.loading = true;
    this.errorMessage = '';

    this.enrollmentService.getEnrollmentsByUserId(this.userId.toString())
      .subscribe({
        next: (res: Enrollment[]) => {
          const list: any[] = (res || []) as any[];

          const normalized = list.map((e: any) => {
            const cid = Number(e?.CourseId ?? e?.courseId ?? 0);
            const status = (e?.Status ?? e?.status ?? 'Pending').toString().trim();
            const dateRaw = (e?.EnrollmentDate ?? e?.enrollmentDate ?? '').toString();

            return {
              ...e,
              Status: status,
              EnrollmentDate: dateRaw,
              CourseTitle: this.courseTitleMap.get(cid) ??
                e?.CourseTitle ?? e?.courseTitle ?? `Course-${cid || 'N/A'}`
            };
          });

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

  getEnrollmentDate(item: any): any {
    const raw = (item?.EnrollmentDate ?? item?.enrollmentDate ?? '').toString();
    if (!raw) return null;
    const d = new Date(raw);
    if (!isFinite(d.getTime()) || d.getFullYear() === 1) return null;
    return d;
  }

  getStatus(item: any): string {
    return (item?.Status ?? item?.status ?? 'Pending').toString().trim();
  }


  openUnenrollConfirm(item: any): void {
    this.selectedItem = item;
    this.showConfirmModal = true;
  }

 
  cancelUnenroll(): void {
    this.showConfirmModal = false;
    this.selectedItem = null;
  }

  confirmUnenroll(): void {
    if (!this.selectedItem) return;
    this.showConfirmModal = false;
    this.unenroll(this.selectedItem);
    this.selectedItem = null;
  }

  unenroll(item: any): void {
    const enrollmentId = Number(item?.EnrollmentId ?? item?.enrollmentId ?? 0);
    if (!enrollmentId) return;

    const previous = [...this.enrolledCourses];
    this.enrolledCourses = this.enrolledCourses.filter((e: any) => {
      const id = Number(e?.EnrollmentId ?? e?.enrollmentId ?? 0);
      return id !== enrollmentId;
    });
  
    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';
  
    this.enrollmentService.unenrollCourse(String(enrollmentId)).subscribe({
      next: () => {
        
        this.loading = false;
        this.successMessage = 'Unenrolled successfully';
        setTimeout(() => (this.successMessage = ''), 2000);
      },
      error: (err) => {
    
        this.loading = false;
        this.enrolledCourses = previous;
  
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

  trackByEnrollmentId(index: number, item: any): number {
    return Number(item?.EnrollmentId ?? item?.enrollmentId ?? index);
  }
}