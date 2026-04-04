import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MaterialService } from 'src/app/services/material.service';
import { CourseService } from 'src/app/services/course.service';

@Component({
  selector: 'app-educatoraddmaterial',
  templateUrl: './educatoraddmaterial.component.html',
  styleUrls: ['./educatoraddmaterial.component.css']
})
export class EducatoraddmaterialComponent implements OnInit {
  courseId = 0;
  materialId = 0;
  editMode = false;

  courseDescription = '';

  model: any = {
    title: '',
    description: '',
    url: '',
    contentType: ''
  };

  saving = false;

  confirmBoxOpen = false;
  confirmType: 'success' | 'error' = 'success';
  confirmMessage = '';

  confirmDeleteOpen = false;
  deleting = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private materialService: MaterialService,
    private courseService: CourseService
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const cid = Number(params['courseId'] || 0);
      const mid = Number(params['materialId'] || 0);

      this.courseId = cid;
      this.materialId = mid;
      this.editMode = this.materialId > 0;

      this.confirmBoxOpen = false;
      this.confirmMessage = '';
      this.confirmType = 'success';
      this.confirmDeleteOpen = false;
      this.saving = false;
      this.deleting = false;

      this.courseDescription = '';
      this.model = { title: '', description: '', url: '', contentType: '' };

      if (this.courseId) {
        this.loadCourseDescription(this.courseId);
      }

      if (this.editMode) {
        this.loadMaterial(this.materialId);
      }
    });
  }

  private loadCourseDescription(id: number): void {
    this.courseService.getCourseById(id).subscribe(
      (c: any) => {
        this.courseDescription = (c?.description ?? c?.Description ?? '').toString();
      },
      () => {
        this.courseDescription = '';
      }
    );
  }

  private loadMaterial(id: number): void {
    this.materialService.getMaterialById(id).subscribe(
      (m: any) => {
        const cid = m?.CourseId ?? m?.courseId ?? this.courseId;
        this.courseId = cid || this.courseId;

        if (this.courseId) {
          this.loadCourseDescription(this.courseId);
        }

        this.model.title = (m?.Title ?? m?.title ?? '').toString();
        this.model.description = (m?.Description ?? m?.description ?? '').toString();
        this.model.url = (m?.URL ?? m?.url ?? '').toString();
        this.model.contentType = (m?.ContentType ?? m?.contentType ?? '').toString();
      },
      () => {}
    );
  }

  onSubmit(): void {
    const payload: any = {
      MaterialId: this.editMode ? this.materialId : 0,
      CourseId: this.courseId,
      Title: this.model.title,
      Description: this.model.description,
      URL: this.model.url,
      UploadDate: new Date().toISOString(),
      ContentType: this.model.contentType
    };

    this.saving = true;

    const req$ = this.editMode
      ? this.materialService.updateMaterial(this.materialId, payload)
      : this.materialService.addMaterial(payload);

    req$.subscribe(
      (res: any) => {
        this.saving = false;
        const status = res?.status;
        const ok = status ? (status === 200 || status === 201 || status === 204) : true;

        if (ok) {
          this.confirmType = 'success';
          this.confirmMessage = this.editMode ? 'Successfully Updated!' : 'Successfully Added!';
        } else {
          this.confirmType = 'error';
          this.confirmMessage = this.editMode ? 'Failed to update material' : 'Failed to add material';
        }

        this.confirmBoxOpen = true;
      },
      (err: any) => {
        this.saving = false;
        const status = err?.status;
        const ok = status === 200 || status === 201 || status === 204;

        if (ok) {
          this.confirmType = 'success';
          this.confirmMessage = this.editMode ? 'Successfully Updated!' : 'Successfully Added!';
        } else {
          this.confirmType = 'error';
          this.confirmMessage = this.editMode ? 'Failed to update material' : 'Failed to add material';
        }

        this.confirmBoxOpen = true;
      }
    );
  }

  onDeleteClick(): void {
    if (!this.editMode || !this.materialId) return;
    this.confirmDeleteOpen = true;
  }

  cancelDelete(): void {
    this.confirmDeleteOpen = false;
  }

  confirmDelete(): void {
    if (!this.materialId) {
      this.confirmDeleteOpen = false;
      this.confirmType = 'error';
      this.confirmMessage = 'Failed to delete material';
      this.confirmBoxOpen = true;
      return;
    }

    this.deleting = true;
    this.confirmDeleteOpen = false;

    this.materialService.deleteMaterial(this.materialId).subscribe(
      (res: any) => {
        this.deleting = false;

        const status = res?.status;
        const ok = status ? (status === 200 || status === 201 || status === 204) : true;

        if (ok) {
          this.confirmType = 'success';
          this.confirmMessage = 'Material deleted successfully';
          this.confirmBoxOpen = true;
          return;
        }

        this.confirmType = 'error';
        this.confirmMessage = 'Failed to delete material';
        this.confirmBoxOpen = true;
      },
      (err: any) => {
        this.deleting = false;

        const status = err?.status;
        const ok = status === 200 || status === 201 || status === 204;

        if (ok) {
          this.confirmType = 'success';
          this.confirmMessage = 'Material deleted successfully';
          this.confirmBoxOpen = true;
          return;
        }

        this.confirmType = 'error';
        this.confirmMessage = 'Failed to delete material';
        this.confirmBoxOpen = true;
      }
    );
  }

  onOk(): void {
    this.confirmBoxOpen = false;

    if (this.confirmType === 'success') {
      this.router.navigateByUrl('/educator/viewcourses');
    }
  }

  onBack(): void {
    this.router.navigateByUrl('/educator/viewcourses');
  }
}
