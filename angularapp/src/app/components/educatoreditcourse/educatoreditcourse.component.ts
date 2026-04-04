import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CourseService } from 'src/app/services/course.service';
import { Course } from 'src/app/models/course.model';

@Component({
  selector: 'app-educatoreditcourse',
  templateUrl: './educatoreditcourse.component.html',
  styleUrls: ['./educatoreditcourse.component.css']
})
export class EducatoreditcourseComponent implements OnInit {
  courseId = 0;

  model: any = {
    title: '',
    description: '',
    courseStartDate: '',
    courseEndDate: '',
    category: 'General',
    level: ''
  };

  levels: string[] = ['Beginner', 'Intermediate', 'Advanced'];
  loading = false;
  saving = false;

  toastVisible = false;
  toastMessage = '';
  toastType: 'success' | 'error' = 'success';
  toastTimer: any;

  confirmUpdateOpen = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private courseService: CourseService
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    this.courseId = idParam ? Number(idParam) : 0;

    if (!this.courseId) {
      this.router.navigate(['/educator/viewcourses']);
      return;
    }

    this.loadCourse();
  }

  loadCourse(): void {
    this.loading = true;
    this.courseService.getCourseById(this.courseId).subscribe(
      (c: any) => {
        this.loading = false;
        this.model.title = c?.title ?? c?.Title ?? '';
        this.model.description = c?.description ?? c?.Description ?? '';
        this.model.courseStartDate = this.toDateInputValue(c?.courseStartDate ?? c?.CourseStartDate);
        this.model.courseEndDate = this.toDateInputValue(c?.courseEndDate ?? c?.CourseEndDate);
        this.model.category = c?.category ?? c?.Category ?? 'General';
        this.model.level = c?.level ?? c?.Level ?? '';
      },
      () => {
        this.loading = false;
        this.router.navigate(['/educator/viewcourses']);
      }
    );
  }

  isEndDateInvalid(): boolean {
    if (!this.model.courseStartDate || !this.model.courseEndDate) return false;
    return new Date(this.model.courseEndDate).getTime() < new Date(this.model.courseStartDate).getTime();
  }

  onSubmit(): void {
    if (this.isEndDateInvalid()) {
      this.showToast('Update failed', 'error');
      return;
    }
    this.confirmUpdateOpen = true;
  }

  cancelUpdate(): void {
    this.confirmUpdateOpen = false;
  }

  confirmUpdate(): void {
    this.confirmUpdateOpen = false;

    const payload: Course = {
      courseId: this.courseId,
      title: this.model.title,
      description: this.model.description,
      courseStartDate: new Date(this.model.courseStartDate).toISOString() as any,
      courseEndDate: new Date(this.model.courseEndDate).toISOString() as any,
      category: this.model.category || 'General',
      level: this.model.level
    } as any;

    this.saving = true;

    this.courseService.updateCourse(this.courseId, payload).subscribe(
      () => {
        this.saving = false;
        this.showToast('Course updated successfully', 'success');
        setTimeout(() => {
          this.router.navigate(['/educator/viewcourses']);
        }, 1600);
      },
      (err: any) => {
        this.saving = false;

        if (err && (err.status === 200 || err.status === 201 || err.status === 204)) {
          this.showToast('Course updated successfully', 'success');
          setTimeout(() => {
            this.router.navigate(['/educator/viewcourses']);
          }, 1600);
          return;
        }

        this.showToast('Update failed', 'error');
        setTimeout(() => {
          this.router.navigate(['/educator/viewcourses']);
        }, 1600);
      }
    );
  }

  onBack(): void {
    this.router.navigate(['/educator/viewcourses']);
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
      }, 1400);
    }, 0);
  }

  private toDateInputValue(value: any): string {
    if (!value) return '';
    const d = new Date(value);
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${mm}-${dd}`;
  }
}