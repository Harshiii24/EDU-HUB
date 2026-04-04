import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CourseService } from 'src/app/services/course.service';

@Component({
  selector: 'app-educatoraddcourse',
  templateUrl: './educatoraddcourse.component.html',
  styleUrls: ['./educatoraddcourse.component.css']
})
export class EducatoraddcourseComponent {
  model: any = {
    title: '',
    description: '',
    courseStartDate: '',
    courseEndDate: '',
    level: ''
  };

  levels: string[] = ['Beginner', 'Intermediate', 'Advanced'];

  saving = false;

  toastVisible = false;
  toastMessage = '';
  toastType: 'success' | 'error' = 'success';
  toastTimer: any;

  constructor(private courseService: CourseService, private router: Router) {}

  isEndDateInvalid(): boolean {
    if (!this.model.courseStartDate || !this.model.courseEndDate) return false;
    return new Date(this.model.courseEndDate).getTime() < new Date(this.model.courseStartDate).getTime();
  }

  onSubmit(): void {
    if (this.isEndDateInvalid()) {
      this.showToast('End Date must be greater than or equal to Start Date', 'error');
      return;
    }

    const payload: any = {
      courseId: 0,
      title: this.model.title,
      description: this.model.description,
      courseStartDate: new Date(this.model.courseStartDate).toISOString(),
      courseEndDate: new Date(this.model.courseEndDate).toISOString(),
      category: '',
      level: this.model.level
    };

    this.saving = true;

    this.courseService.addCourse(payload).subscribe(
      (res: any) => {
        this.saving = false;

        const status = res?.status;
        if (status === 200 || status === 201 || status === 204) {
          this.showToast('Course added successfully', 'success');
          setTimeout(() => {
            this.router.navigate(['/educator/viewcourses']);
          }, 1000);
          return;
        }

        this.showToast('Failed to add course', 'error');
      },
      (err: any) => {
        this.saving = false;

        const status = err?.status;
        if (status === 200 || status === 201 || status === 204) {
          this.showToast('Course added successfully', 'success');
          setTimeout(() => {
            this.router.navigate(['/educator/viewcourses']);
          }, 1000);
          return;
        }

        const msg =
          err?.error?.errors ? JSON.stringify(err.error.errors) :
          typeof err?.error === 'string' ? err.error :
          err?.error?.message ? err.error.message :
          err?.message ? err.message :
          'Failed to add course';

        this.showToast(msg, 'error');
      }
    );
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

  closeToast(): void {
    this.toastVisible = false;
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
    }
  }
}
