import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CourseService } from 'src/app/services/course.service';
import { MaterialService } from 'src/app/services/material.service';
import { EnrollmentService } from 'src/app/services/enrollment.service';
import { Course } from 'src/app/models/course.model';
import { Material } from 'src/app/models/material.model';
import { Enrollment } from 'src/app/models/enrollment.model';

@Component({
  selector: 'app-studentviewcourse',
  templateUrl: './studentviewcourse.component.html',
  styleUrls: ['./studentviewcourse.component.css']
})
export class StudentviewcourseComponent implements OnInit {
  courses: Course[] = [];
  filteredCourses: Course[] = [];
  searchText = '';
  loading = false;

  selectedCourse: Course | null = null;

  showEnrollFormPopup = false;

  showMaterialPopup = false;
  materialLoading = false;
  materialList: Material[] = [];
  materialCourseTitle = '';

  termsPopupOpen = false;
  termsModel = { accepted: false };

  enrollModel = {
    studentName: '',
    email: '',
    mobileNumber: '',
    agree: false
  };

  toastVisible = false;
  toastMessage = '';
  toastType: 'success' | 'error' | 'warning' = 'success';
  toastTimer: any;

  enrolledCourseIds = new Set<number>();
  enrollmentStatusByCourseId = new Map<number, string>();

  constructor(
    private courseService: CourseService,
    private materialService: MaterialService,
    private enrollmentService: EnrollmentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.fetchCourses();
    this.fetchEnrollmentStatus();
  }

  private fetchEnrollmentStatus(): void {
    const userId = Number(localStorage.getItem('userId') || 0);
    if (!userId) return;

    this.enrollmentService.getEnrollmentsByUserId(userId.toString()).subscribe(
      (list: any[]) => {
        this.enrolledCourseIds.clear();
        this.enrollmentStatusByCourseId.clear();

        (list || []).forEach((e: any) => {
          const cid = Number(e?.CourseId ?? e?.courseId ?? 0);
          const status = (e?.Status ?? e?.status ?? '').toString();

          if (!cid) return;

          this.enrollmentStatusByCourseId.set(cid, status);

          if (status === 'Pending' || status === 'Approved') {
            this.enrolledCourseIds.add(cid);
          }
        });
      },
      () => {
        this.enrolledCourseIds.clear();
        this.enrollmentStatusByCourseId.clear();
      }
    );
  }

  fetchCourses(): void {
    this.loading = true;
    this.courseService.getAllCourses().subscribe(
      (data: any) => {
        this.courses = data || [];
        this.filteredCourses = [...this.courses];
        this.loading = false;
      },
      () => {
        this.courses = [];
        this.filteredCourses = [];
        this.loading = false;
        this.showToast('Failed to load courses', 'error');
      }
    );
  }

  onSearchChange(value: string): void {
    this.searchText = value;
    const q = (value || '').toLowerCase().trim();
    if (!q) {
      this.filteredCourses = [...this.courses];
      return;
    }

    this.filteredCourses = this.courses.filter((c: any) => {
      const name = (this.getCourseName(c) || '').toLowerCase();
      const desc = (this.getCourseDescription(c) || '').toLowerCase();
      return name.includes(q) || desc.includes(q);
    });
  }

  onEnrollClick(course: Course): void {
    const cid = this.getId(course);
    const status = (this.enrollmentStatusByCourseId.get(cid) || '').toString();

    if (status === 'Approved') {
      this.showToast('Already enrolled in this course', 'error');
      return;
    }

    if (status === 'Pending') {
      this.showToast('Your enrollment request is already pending', 'warning');
      return;
    }

    if (status === 'Rejected') {
      this.showToast('Your request was rejected earlier. You can enroll again.', 'warning');
    }

    this.selectedCourse = course;
    this.enrollModel = {
      studentName: '',
      email: '',
      mobileNumber: '',
      agree: false
    };
    this.termsModel.accepted = false;
    this.showEnrollFormPopup = true;
  }

  onSubmitEnrollment(): void {
    if (!this.selectedCourse) {
      this.showToast('Enrollment Failed', 'error');
      return;
    }

    if (!this.enrollModel.agree) {
      this.showToast('Please accept the terms', 'warning');
      return;
    }

    const courseIdNum = this.getId(this.selectedCourse);
    const courseId = courseIdNum.toString();
    const userIdNum = Number(localStorage.getItem('userId') || 0);
    const userId = userIdNum.toString();

    if (!userIdNum) {
      this.showToast('User not logged in', 'error');
      return;
    }

    const existingStatus = (this.enrollmentStatusByCourseId.get(courseIdNum) || '').toString();
    if (existingStatus === 'Approved') {
      this.showEnrollFormPopup = false;
      this.showToast('Already enrolled in this course', 'error');
      return;
    }
    if (existingStatus === 'Pending') {
      this.showEnrollFormPopup = false;
      this.showToast('Your enrollment request is already pending', 'warning');
      return;
    }

    this.enrollmentService.enrollCourse(courseId, userId).subscribe(
      (_res: Enrollment[]) => {
        this.showEnrollFormPopup = false;

        this.enrollmentStatusByCourseId.set(courseIdNum, 'Pending');
        this.enrolledCourseIds.add(courseIdNum);

        this.showToast('Enrollment Successful', 'success');
        setTimeout(() => {
          this.router.navigate(['/student/courses']);
        }, 1000);
      },
      (err: any) => {
        this.showEnrollFormPopup = false;

        if (err?.status === 409) {
          this.enrollmentStatusByCourseId.set(courseIdNum, 'Approved');
          this.enrolledCourseIds.add(courseIdNum);
          this.showToast('Already enrolled in this course', 'error');
          return;
        }

        const status = err?.status;
        if (status === 200 || status === 201 || status === 204) {
          this.enrollmentStatusByCourseId.set(courseIdNum, 'Pending');
          this.enrolledCourseIds.add(courseIdNum);
          this.showToast('Enrollment Successful', 'success');
          setTimeout(() => {
            this.router.navigate(['/student/courses']);
          }, 1000);
          return;
        }

        this.showToast('Enrollment Failed', 'error');
      }
    );
  }

  onCancelEnrollment(): void {
    this.showEnrollFormPopup = false;
    this.showToast('Enrollment Cancelled', 'warning');
  }

  onCloseEnrollPopup(): void {
    this.showEnrollFormPopup = false;
  }

  openTermsPopup(): void {
    this.termsModel.accepted = !!this.enrollModel.agree;
    this.termsPopupOpen = true;
  }

  closeTermsPopup(): void {
    this.termsPopupOpen = false;
  }

  confirmTerms(): void {
    this.enrollModel.agree = this.termsModel.accepted;
    this.termsPopupOpen = false;
  }

  onViewMaterialClick(course: Course): void {
    this.selectedCourse = course;
    const courseId = this.getId(course);

    this.materialCourseTitle = this.getCourseName(course);
    this.materialList = [];
    this.materialLoading = true;
    this.showMaterialPopup = true;

    this.materialService.getMaterialsByCourseId(courseId).subscribe(
      (data: any) => {
        this.materialList = data || [];
        this.materialLoading = false;
      },
      () => {
        this.materialList = [];
        this.materialLoading = false;
      }
    );
  }

  onCloseMaterialPopup(): void {
    this.showMaterialPopup = false;
    this.materialLoading = false;
    this.materialList = [];
    this.materialCourseTitle = '';
  }

  closeToast(): void {
    this.toastVisible = false;
    if (this.toastTimer) clearTimeout(this.toastTimer);
  }

  private showToast(message: string, type: 'success' | 'error' | 'warning'): void {
    this.toastVisible = false;

    setTimeout(() => {
      this.toastMessage = message;
      this.toastType = type;
      this.toastVisible = true;

      if (this.toastTimer) clearTimeout(this.toastTimer);

      this.toastTimer = setTimeout(() => {
        this.toastVisible = false;
      }, 2000);
    }, 0);
  }

  getId(c: Course): number {
    const anyC: any = c as any;
    return anyC.courseId ?? anyC.CourseId ?? anyC.id ?? anyC.Id ?? 0;
  }

  getCourseName(c: Course): string {
    const anyC: any = c as any;
    return (anyC.title || anyC.Title || anyC.courseName || anyC.name || '').toString();
  }

  getCourseDescription(c: Course): string {
    const anyC: any = c as any;
    return (anyC.description || anyC.Description || anyC.courseDescription || '').toString();
  }

  getStartDate(c: Course): any {
    const anyC: any = c as any;
    return anyC.courseStartDate || anyC.CourseStartDate || anyC.startDate || null;
  }

  getEndDate(c: Course): any {
    const anyC: any = c as any;
    return anyC.courseEndDate || anyC.CourseEndDate || anyC.endDate || null;
  }

  getMaterialTitle(m: any): string {
    return (m?.Title ?? m?.title ?? '').toString();
  }

  getMaterialDescription(m: any): string {
    return (m?.Description ?? m?.description ?? '').toString();
  }

  getMaterialUrl(m: any): string {
    return (m?.URL ?? m?.url ?? '').toString();
  }

  getMaterialUploadDate(m: any): any {
    return m?.UploadDate ?? m?.uploadDate ?? null;
  }

  getMaterialContentType(m: any): string {
    return (m?.ContentType ?? m?.contentType ?? '').toString();
  }
}