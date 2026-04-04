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

  selectedCourse: Course | null = null;

  showEnrollFormPopup = false;

  showMaterialPopup = false;
  materialLoading = false;
  materialList: Material[] = [];
  materialCourseTitle = '';

  toastVisible = false;
  toastMessage = '';
  toastType: 'success' | 'error' = 'success';
  toastTimer: any;

  loading = false;

  enrollModel = {
    studentName: '',
    email: '',
    mobileNumber: '',
    agree: false
  };

  termsPopupOpen = false;

  termsModel = {
    accepted: false
  };

  constructor(
    private courseService: CourseService,
    private materialService: MaterialService,
    private enrollmentService: EnrollmentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.fetchCourses();
  }

  fetchCourses(): void {
    this.loading = true;
    this.courseService.getAllCourses().subscribe(
      (data) => {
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

    this.filteredCourses = this.courses.filter(c => {
      const name = (this.getCourseName(c) || '').toLowerCase();
      const desc = (this.getCourseDescription(c) || '').toLowerCase();
      return name.includes(q) || desc.includes(q);
    });
  }

  onEnrollClick(course: Course): void {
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
      this.showToast('Please accept the terms', 'error');
      return;
    }

    const courseId = this.getId(this.selectedCourse).toString();
    const userId = (localStorage.getItem('userId') || '').toString();

    if (!userId) {
      this.showToast('User not logged in', 'error');
      return;
    }

    this.enrollmentService.enrollCourse(courseId, userId).subscribe(
      (_res: Enrollment[]) => {
        this.showEnrollFormPopup = false;
        this.showToast('Enrollment Successful', 'success');
        setTimeout(() => {
          this.router.navigate(['/enrolled']);
        }, 1000);
      },
      (err: any) => {
        this.showEnrollFormPopup = false;

        const status = err?.status;
        if (status === 200 || status === 201 || status === 204) {
          this.showToast('Enrollment Successful', 'success');
          setTimeout(() => {
            this.router.navigate(['/enrolled']);
          }, 1000);
          return;
        }

        this.showToast('Enrollment Failed', 'error');
      }
    );
  }

  onCancelEnrollment(): void {
    this.showEnrollFormPopup = false;
    this.showToast('Enrollment Cancelled', 'error');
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

  closeToast(): void {
    this.toastVisible = false;
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
    }
  }

  private showToast(message: string, type: 'success' | 'error'): void {
    this.toastVisible = false;

    setTimeout(() => {
      this.toastMessage = message;
      this.toastType = type;
      this.toastVisible = true;

      if (this.toastTimer) {
        clearTimeout(this.toastTimer);
      }

      this.toastTimer = setTimeout(() => {
        this.toastVisible = false;
      }, 1000);
    }, 0);
  }

  getId(c: Course): number {
    const anyC: any = c as any;
    return anyC.courseId ?? anyC.CourseId ?? anyC.id ?? anyC.Id ?? 0;
  }

  getCourseName(c: Course): string {
    const anyC: any = c as any;
    return (anyC.title || anyC.courseName || anyC.name || '').toString();
  }

  getCourseDescription(c: Course): string {
    const anyC: any = c as any;
    return (anyC.description || anyC.courseDescription || '').toString();
  }

  getStartDate(c: Course): any {
    const anyC: any = c as any;
    return anyC.courseStartDate || anyC.startDate || null;
  }

  getEndDate(c: Course): any {
    const anyC: any = c as any;
    return anyC.courseEndDate || anyC.endDate || null;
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