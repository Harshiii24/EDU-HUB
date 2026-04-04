// import { Component, OnInit } from '@angular/core';
// import { Router } from '@angular/router';
// import { CourseService } from 'src/app/services/course.service';
// import { Course } from 'src/app/models/course.model';

// @Component({
//   selector: 'app-studentviewcourse',
//   templateUrl: './studentviewcourse.component.html',
//   styleUrls: ['./studentviewcourse.component.css']
// })
// export class StudentviewcourseComponent implements OnInit {
//   courses: Course[] = [];
//   filteredCourses: Course[] = [];
//   searchText = '';

//   selectedCourse: Course | null = null;

//   showEnrollFormPopup = false;
//   showMaterialPopup = false;

//   toastVisible = false;
//   toastMessage = '';
//   toastType: 'success' | 'error' = 'success';

//   loading = false;

//   enrollModel = {
//     studentName: '',
//     email: '',
//     mobileNumber: '',
//     agree: false
//   };

//   constructor(private courseService: CourseService, private router: Router) {}

//   ngOnInit(): void {
//     this.fetchCourses();
//   }

//   fetchCourses(): void {
//     this.loading = true;
//     this.courseService.getAllCourses().subscribe(
//       (data) => {
//         this.courses = data || [];
//         this.filteredCourses = [...this.courses];
//         this.loading = false;
//       },
//       () => {
//         this.courses = [];
//         this.filteredCourses = [];
//         this.loading = false;
//         this.showToast('Failed to load courses', 'error');
//       }
//     );
//   }

//   onSearchChange(value: string): void {
//     this.searchText = value;
//     const q = (value || '').toLowerCase().trim();
//     if (!q) {
//       this.filteredCourses = [...this.courses];
//       return;
//     }
//     this.filteredCourses = this.courses.filter(c =>
//       ((c as any).courseName || '').toLowerCase().includes(q) ||
//       ((c as any).courseDescription || '').toLowerCase().includes(q)
//     );
//   }

//   onEnrollClick(course: Course): void {
//     this.selectedCourse = course;
//     this.enrollModel = {
//       studentName: '',
//       email: '',
//       mobileNumber: '',
//       agree: false
//     };
//     this.showEnrollFormPopup = true;
//   }

//   onSubmitEnrollment(): void {
//     this.showEnrollFormPopup = false;
//     this.showToast('Enrollment Successful', 'success');
//     setTimeout(() => {
//       this.toastVisible = false;
//       this.router.navigate(['/enrolled']);
//     }, 900);
//   }

//   onCancelEnrollment(): void {
//     this.showEnrollFormPopup = false;
//     this.showToast('Enrollment Cancelled', 'error');
//     setTimeout(() => {
//       this.toastVisible = false;
//     }, 900);
//   }

//   onViewMaterialClick(course: Course): void {
//     this.selectedCourse = course;
//     this.showMaterialPopup = true;
//   }

//   onCloseMaterialPopup(): void {
//     this.showMaterialPopup = false;
//   }

//   onCloseEnrollPopup(): void {
//     this.showEnrollFormPopup = false;
//   }

//   closeToast(): void {
//     this.toastVisible = false;
//   }

//   private showToast(message: string, type: 'success' | 'error'): void {
//     this.toastMessage = message;
//     this.toastType = type;
//     this.toastVisible = true;
//   }

//   getCourseName(c: Course): string {
//     return ((c as any).courseName || (c as any).name || '').toString();
//   }

//   getCourseDescription(c: Course): string {
//     return ((c as any).courseDescription || (c as any).description || '').toString();
//   }

//   getStartDate(c: Course): any {
//     return (c as any).startDate || null;
//   }

//   getEndDate(c: Course): any {
//     return (c as any).endDate || null;
//   }

//   getMaterialTitle(c: Course): string {
//     return ((c as any).materialTitle || (c as any).title || this.getCourseName(c) || 'Material').toString();
//   }

//   getMaterialDescription(c: Course): string {
//     return ((c as any).materialDescription || (c as any).material || this.getCourseDescription(c) || '').toString();
//   }
// }

import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CourseService } from 'src/app/services/course.service';
import { Course } from 'src/app/models/course.model';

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

  constructor(private courseService: CourseService, private router: Router) {}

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
    this.showEnrollFormPopup = true;
  }

  onSubmitEnrollment(): void {
    this.showEnrollFormPopup = false;
    this.showToast('Enrollment Successful', 'success');
    setTimeout(() => {
      this.router.navigate(['/enrolled']);
    }, 1000);
  }

  onCancelEnrollment(): void {
    this.showEnrollFormPopup = false;
    this.showToast('Enrollment Cancelled', 'error');
  }

  onViewMaterialClick(course: Course): void {
    this.selectedCourse = course;
    this.showMaterialPopup = true;
  }

  onCloseMaterialPopup(): void {
    this.showMaterialPopup = false;
  }

  onCloseEnrollPopup(): void {
    this.showEnrollFormPopup = false;
  }

  closeToast(): void {
    this.toastVisible = false;
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
    }
  }

  private showToast(message: string, type: 'success' | 'error'): void {
    this.toastMessage = message;
    this.toastType = type;
    this.toastVisible = true;

    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
    }

    this.toastTimer = setTimeout(() => {
      this.toastVisible = false;
    }, 1000);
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

  getMaterialTitle(c: Course): string {
    const anyC: any = c as any;
    return (anyC.materialTitle || anyC.title || this.getCourseName(c) || 'Material').toString();
  }

  getMaterialDescription(c: Course): string {
    const anyC: any = c as any;
    return (anyC.materialDescription || anyC.material || anyC.description || this.getCourseDescription(c) || '').toString();
  }
}
