// import { Component, OnInit } from '@angular/core';
// import { Router } from '@angular/router';
// import { CourseService } from 'src/app/services/course.service';
// import { MaterialService } from 'src/app/services/material.service';
// import { Course } from 'src/app/models/course.model';
// import { Material } from 'src/app/models/material.model';
// import { forkJoin, of } from 'rxjs';
// import { catchError } from 'rxjs/operators';

// @Component({
//   selector: 'app-educatorviewcourse',
//   templateUrl: './educatorviewcourse.component.html',
//   styleUrls: ['./educatorviewcourse.component.css']
// })
// export class EducatorviewcourseComponent implements OnInit {
//   courses: Course[] = [];
//   filteredCourses: Course[] = [];
//   searchText = '';
//   loading = false;

//   confirmDeleteOpen = false;
//   selectedCourse: any = null;

//   materialPopupOpen = false;
//   materialLoading = false;
//   materialList: Material[] = [];
//   materialCourseTitle = '';

//   toastVisible = false;
//   toastMessage = '';
//   toastType: 'success' | 'error' = 'success';
//   toastTimer: any;

//   materialByCourseId = new Map<number, number>();

//   constructor(
//     private courseService: CourseService,
//     private materialService: MaterialService,
//     private router: Router
//   ) {}

//   ngOnInit(): void {
//     this.fetchCourses();
//   }

//   fetchCourses(): void {
//     this.loading = true;
//     this.courseService.getAllCourses().subscribe(
//       (data: any) => {
//         this.courses = data || [];
//         this.filteredCourses = [...this.courses];
//         this.loading = false;
//         this.fetchMaterialMap();
//       },
//       () => {
//         this.courses = [];
//         this.filteredCourses = [];
//         this.loading = false;
//         this.materialByCourseId.clear();
//         this.showToast('Failed to load courses', 'error');
//       }
//     );
//   }

//   fetchMaterialMap(): void {
//     this.materialByCourseId.clear();
//     if (!this.courses.length) return;

//     const calls = this.courses.map((c: any) => {
//       const courseId = this.getId(c);
//       return this.materialService.getMaterialsByCourseId(courseId).pipe(
//         catchError(() => of([] as any[]))
//       );
//     });

//     forkJoin(calls).subscribe((results: any[]) => {
//       results.forEach((materials: any[], index: number) => {
//         const course = this.courses[index] as any;
//         const courseId = this.getId(course);
//         const list = materials || [];
//         if (!list.length) return;

//         list.sort((a: any, b: any) => {
//           const da = new Date(this.getMaterialUploadDate(a) || 0).getTime();
//           const db = new Date(this.getMaterialUploadDate(b) || 0).getTime();
//           return db - da;
//         });

//         const latest = list[0];
//         const materialId = this.getMaterialId(latest);
//         if (materialId) this.materialByCourseId.set(courseId, materialId);
//       });
//     });
//   }

//   onSearchChange(value: string): void {
//     this.searchText = value;
//     const q = (value || '').toLowerCase().trim();
//     if (!q) {
//       this.filteredCourses = [...this.courses];
//       return;
//     }

//     this.filteredCourses = this.courses.filter((c: any) => {
//       const title = (this.getTitle(c) || '').toLowerCase();
//       const desc = (this.getDescription(c) || '').toLowerCase();
//       const level = (this.getLevel(c) || '').toLowerCase();
//       return title.includes(q) || desc.includes(q) || level.includes(q);
//     });
//   }

//   onEditClick(course: any): void {
//     const id = this.getId(course);
//     this.router.navigate([`/educator/editcourse/${id}`]);
//   }

//   hasMaterial(course: any): boolean {
//     const courseId = this.getId(course);
//     return this.materialByCourseId.has(courseId);
//   }

//   onMaterialActionClick(course: any): void {
//     const courseId = this.getId(course);
//     const materialId = this.materialByCourseId.get(courseId);

//     if (materialId) {
//       this.router.navigate(['/educator/addmaterial'], { queryParams: { courseId, materialId } });
//     } else {
//       this.router.navigate(['/educator/addmaterial'], { queryParams: { courseId } });
//     }
//   }

//   onViewMaterialClick(course: any): void {
//     const courseId = this.getId(course);

//     this.materialCourseTitle = this.getTitle(course);
//     this.materialList = [];
//     this.materialLoading = true;
//     this.materialPopupOpen = true;

//     this.materialService.getMaterialsByCourseId(courseId).subscribe(
//       (data: any) => {
//         this.materialList = data || [];
//         this.materialLoading = false;
//       },
//       () => {
//         this.materialList = [];
//         this.materialLoading = false;
//       }
//     );
//   }

//   closeMaterialPopup(): void {
//     this.materialPopupOpen = false;
//     this.materialLoading = false;
//     this.materialList = [];
//     this.materialCourseTitle = '';
//   }

//   onDeleteClick(course: any): void {
//     this.selectedCourse = course;
//     this.confirmDeleteOpen = true;
//   }

//   cancelDelete(): void {
//     this.confirmDeleteOpen = false;
//     this.selectedCourse = null;
//   }

//   confirmDelete(): void {
//     const id = this.getId(this.selectedCourse);
//     this.confirmDeleteOpen = false;

//     if (!id) {
//       this.showToast('Failed to delete course', 'error');
//       this.selectedCourse = null;
//       return;
//     }

//     this.courseService.deleteCourse(id).subscribe(
//       (res: any) => {
//         const status = res?.status;
//         if (status === 200 || status === 201 || status === 204 || status == null) {
//           this.courses = this.courses.filter(c => this.getId(c) !== id);
//           this.filteredCourses = this.filteredCourses.filter(c => this.getId(c) !== id);
//           this.materialByCourseId.delete(id);
//           this.showToast('Course deleted successfully', 'success');
//         } else {
//           this.showToast('Failed to delete course', 'error');
//         }
//         this.selectedCourse = null;
//       },
//       (err: any) => {
//         const status = err?.status;
//         if (status === 200 || status === 201 || status === 204) {
//           this.courses = this.courses.filter(c => this.getId(c) !== id);
//           this.filteredCourses = this.filteredCourses.filter(c => this.getId(c) !== id);
//           this.materialByCourseId.delete(id);
//           this.showToast('Course deleted successfully', 'success');
//         } else {
//           this.showToast('Failed to delete course', 'error');
//         }
//         this.selectedCourse = null;
//       }
//     );
//   }

//   closeToast(): void {
//     this.toastVisible = false;
//     if (this.toastTimer) clearTimeout(this.toastTimer);
//   }

//   private showToast(message: string, type: 'success' | 'error'): void {
//     this.toastVisible = false;

//     setTimeout(() => {
//       this.toastMessage = message;
//       this.toastType = type;
//       this.toastVisible = true;

//       if (this.toastTimer) clearTimeout(this.toastTimer);

//       this.toastTimer = setTimeout(() => {
//         this.toastVisible = false;
//       }, 1200);
//     }, 0);
//   }

//   getId(c: any): number {
//     return c?.courseId ?? c?.CourseId ?? c?.id ?? c?.Id ?? 0;
//   }

//   getTitle(c: any): string {
//     return (c?.title ?? c?.Title ?? '').toString();
//   }

//   getDescription(c: any): string {
//     return (c?.description ?? c?.Description ?? '').toString();
//   }

//   getStartDate(c: any): any {
//     return c?.courseStartDate ?? c?.CourseStartDate ?? null;
//   }

//   getEndDate(c: any): any {
//     return c?.courseEndDate ?? c?.CourseEndDate ?? null;
//   }

//   getLevel(c: any): string {
//     return (c?.level ?? c?.Level ?? '').toString();
//   }

//   getMaterialId(m: any): number {
//     return m?.MaterialId ?? m?.materialId ?? 0;
//   }

//   getMaterialTitle(m: any): string {
//     return (m?.Title ?? m?.title ?? '').toString();
//   }

//   getMaterialDescription(m: any): string {
//     return (m?.Description ?? m?.description ?? '').toString();
//   }

//   getMaterialUrl(m: any): string {
//     return (m?.URL ?? m?.url ?? '').toString();
//   }

//   getMaterialUploadDate(m: any): any {
//     return m?.UploadDate ?? m?.uploadDate ?? null;
//   }

//   getMaterialContentType(m: any): string {
//     return (m?.ContentType ?? m?.contentType ?? '').toString();
//   }
// }
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CourseService } from 'src/app/services/course.service';
import { MaterialService } from 'src/app/services/material.service';
import { Course } from 'src/app/models/course.model';
import { Material } from 'src/app/models/material.model';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Component({
  selector: 'app-educatorviewcourse',
  templateUrl: './educatorviewcourse.component.html',
  styleUrls: ['./educatorviewcourse.component.css']
})
export class EducatorviewcourseComponent implements OnInit {
  courses: Course[] = [];
  filteredCourses: Course[] = [];
  searchText = '';
  loading = false;

  viewMode: 'table' | 'card' = 'table';

  confirmDeleteOpen = false;
  selectedCourse: any = null;

  materialPopupOpen = false;
  materialLoading = false;
  materialList: Material[] = [];
  materialCourseTitle = '';

  toastVisible = false;
  toastMessage = '';
  toastType: 'success' | 'error' = 'success';
  toastTimer: any;

  materialByCourseId = new Map<number, number>();

  constructor(
    private courseService: CourseService,
    private materialService: MaterialService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.fetchCourses();
  }

  toggleView(): void {
    this.viewMode = this.viewMode === 'table' ? 'card' : 'table';
  }

  fetchCourses(): void {
    this.loading = true;
    this.courseService.getAllCourses().subscribe(
      (data: any) => {
        this.courses = data || [];
        this.filteredCourses = [...this.courses];
        this.loading = false;
        this.fetchMaterialMap();
      },
      () => {
        this.courses = [];
        this.filteredCourses = [];
        this.loading = false;
        this.materialByCourseId.clear();
        this.showToast('Failed to load courses', 'error');
      }
    );
  }

  fetchMaterialMap(): void {
    this.materialByCourseId.clear();
    if (!this.courses.length) return;

    const calls = this.courses.map((c: any) => {
      const courseId = this.getId(c);
      return this.materialService.getMaterialsByCourseId(courseId).pipe(
        catchError(() => of([] as any[]))
      );
    });

    forkJoin(calls).subscribe((results: any[]) => {
      results.forEach((materials: any[], index: number) => {
        const course = this.courses[index] as any;
        const courseId = this.getId(course);
        const list = materials || [];
        if (!list.length) return;

        list.sort((a: any, b: any) => {
          const da = new Date(this.getMaterialUploadDate(a) || 0).getTime();
          const db = new Date(this.getMaterialUploadDate(b) || 0).getTime();
          return db - da;
        });

        const latest = list[0];
        const materialId = this.getMaterialId(latest);
        if (materialId) this.materialByCourseId.set(courseId, materialId);
      });
    });
  }

  onSearchChange(value: string): void {
    this.searchText = value;
    const q = (value || '').toLowerCase().trim();
    if (!q) {
      this.filteredCourses = [...this.courses];
      return;
    }

    this.filteredCourses = this.courses.filter((c: any) => {
      const title = (this.getTitle(c) || '').toLowerCase();
      const desc = (this.getDescription(c) || '').toLowerCase();
      const level = (this.getLevel(c) || '').toLowerCase();
      return title.includes(q) || desc.includes(q) || level.includes(q);
    });
  }

  onEditClick(course: any): void {
    const id = this.getId(course);
    this.router.navigate([`/educator/editcourse/${id}`]);
  }

  hasMaterial(course: any): boolean {
    const courseId = this.getId(course);
    return this.materialByCourseId.has(courseId);
  }

  onMaterialActionClick(course: any): void {
    const courseId = this.getId(course);
    const materialId = this.materialByCourseId.get(courseId);

    if (materialId) {
      this.router.navigate(['/educator/addmaterial'], { queryParams: { courseId, materialId } });
    } else {
      this.router.navigate(['/educator/addmaterial'], { queryParams: { courseId } });
    }
  }

  onViewMaterialClick(course: any): void {
    const courseId = this.getId(course);

    this.materialCourseTitle = this.getTitle(course);
    this.materialList = [];
    this.materialLoading = true;
    this.materialPopupOpen = true;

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

  closeMaterialPopup(): void {
    this.materialPopupOpen = false;
    this.materialLoading = false;
    this.materialList = [];
    this.materialCourseTitle = '';
  }

  onDeleteClick(course: any): void {
    this.selectedCourse = course;
    this.confirmDeleteOpen = true;
  }

  cancelDelete(): void {
    this.confirmDeleteOpen = false;
    this.selectedCourse = null;
  }

  confirmDelete(): void {
    const id = this.getId(this.selectedCourse);
    this.confirmDeleteOpen = false;

    if (!id) {
      this.showToast('Failed to delete course', 'error');
      this.selectedCourse = null;
      return;
    }

    this.courseService.deleteCourse(id).subscribe(
      (res: any) => {
        const status = res?.status;
        if (status === 200 || status === 201 || status === 204 || status == null) {
          this.courses = this.courses.filter(c => this.getId(c) !== id);
          this.filteredCourses = this.filteredCourses.filter(c => this.getId(c) !== id);
          this.materialByCourseId.delete(id);
          this.showToast('Course deleted successfully', 'success');
        } else {
          this.showToast('Failed to delete course', 'error');
        }
        this.selectedCourse = null;
      },
      (err: any) => {
        const status = err?.status;
        if (status === 200 || status === 201 || status === 204) {
          this.courses = this.courses.filter(c => this.getId(c) !== id);
          this.filteredCourses = this.filteredCourses.filter(c => this.getId(c) !== id);
          this.materialByCourseId.delete(id);
          this.showToast('Course deleted successfully', 'success');
        } else {
          this.showToast('Failed to delete course', 'error');
        }
        this.selectedCourse = null;
      }
    );
  }

  closeToast(): void {
    this.toastVisible = false;
    if (this.toastTimer) clearTimeout(this.toastTimer);
  }

  private showToast(message: string, type: 'success' | 'error'): void {
    this.toastVisible = false;

    setTimeout(() => {
      this.toastMessage = message;
      this.toastType = type;
      this.toastVisible = true;

      if (this.toastTimer) clearTimeout(this.toastTimer);

      this.toastTimer = setTimeout(() => {
        this.toastVisible = false;
      }, 1200);
    }, 0);
  }

  getId(c: any): number {
    return c?.courseId ?? c?.CourseId ?? c?.id ?? c?.Id ?? 0;
  }

  getTitle(c: any): string {
    return (c?.title ?? c?.Title ?? '').toString();
  }

  getDescription(c: any): string {
    return (c?.description ?? c?.Description ?? '').toString();
  }

  getStartDate(c: any): any {
    return c?.courseStartDate ?? c?.CourseStartDate ?? null;
  }

  getEndDate(c: any): any {
    return c?.courseEndDate ?? c?.CourseEndDate ?? null;
  }

  getLevel(c: any): string {
    return (c?.level ?? c?.Level ?? '').toString();
  }

  getMaterialId(m: any): number {
    return m?.MaterialId ?? m?.materialId ?? 0;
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