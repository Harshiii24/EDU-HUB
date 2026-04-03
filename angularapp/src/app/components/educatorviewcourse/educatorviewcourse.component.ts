import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CourseService } from 'src/app/services/course.service';
import { Course } from 'src/app/models/course.model';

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

  confirmDeleteOpen = false;
  selectedCourse: any = null;

  materialPopupOpen = false;
  materialCourse: any = null;

  toastVisible = false;
  toastMessage = '';
  toastType: 'success' | 'error' = 'success';
  toastTimer: any;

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
      const title = (this.getTitle(c) || '').toLowerCase();
      const desc = (this.getDescription(c) || '').toLowerCase();
      const level = (this.getLevel(c) || '').toLowerCase();
      return title.includes(q) || desc.includes(q) || level.includes(q);
    });
  }

  onEditClick(course: any): void {
    const id = this.getId(course);
    this.router.navigate([`educator/editcourse/${id}`]);
  }

  onAddMaterialClick(course: any): void {
    const id = this.getId(course);
    this.router.navigate(['educator/addmaterial'], { queryParams: { courseId: id } });
  }

  onViewMaterialClick(course: any): void {
    this.materialCourse = course;
    this.materialPopupOpen = true;
  }

  closeMaterialPopup(): void {
    this.materialPopupOpen = false;
    this.materialCourse = null;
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
  
        if (status === 200 || status === 201 || status === 204) {
          this.courses = this.courses.filter(c => this.getId(c) !== id);
          this.filteredCourses = this.filteredCourses.filter(c => this.getId(c) !== id);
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
      }, 1000);
    }, 0);
  }

  getId(c: any): number {
    return c?.courseId ?? c?.CourseId ?? c?.id ?? 0;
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

  getMaterialTitle(c: any): string {
    return (c?.materialTitle ?? c?.title ?? c?.Title ?? 'Material').toString();
  }

  getMaterialDescription(c: any): string {
    return (c?.materialDescription ?? c?.description ?? c?.Description ?? '').toString();
  }
}