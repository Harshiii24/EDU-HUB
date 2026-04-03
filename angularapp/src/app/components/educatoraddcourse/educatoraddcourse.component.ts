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

  toastVisible = false;
  toastMessage = '';
  toastType: 'success' | 'error' = 'success';
  toastTimer: any;

  saving = false;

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
      category: 'General',
      level: this.model.level
    };

    this.saving = true;
    this.courseService.addCourse(payload).subscribe(
      () => {
        this.saving = false;
        this.showToast('Course added successfully', 'success');
        setTimeout(() => {
          this.router.navigate(['/educatorviewcourse']);
        }, 1000);
      },
      (err) => {
        this.saving = false;
        const msg = err?.error?.message || 'Failed to add course';
        this.showToast(msg, 'error');
      }
    );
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

  closeToast(): void {
    this.toastVisible = false;
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
    }
  }
}