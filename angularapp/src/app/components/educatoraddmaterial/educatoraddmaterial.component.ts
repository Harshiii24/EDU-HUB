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

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private materialService: MaterialService,
    private courseService: CourseService
  ) {}

  ngOnInit(): void {
    const qpId = this.route.snapshot.queryParamMap.get('courseId');
    this.courseId = qpId ? Number(qpId) : 0;

    if (this.courseId) {
      this.courseService.getCourseById(this.courseId).subscribe(
        (c: any) => {
          this.courseDescription = c?.description ?? '';
        },
        () => {
          this.courseDescription = '';
        }
      );
    }
  }

  onSubmit(): void {
    const payload: any = {
      MaterialId: 0,
      CourseId: this.courseId,
      Title: this.model.title,
      Description: this.model.description,
      URL: this.model.url,
      UploadDate: new Date().toISOString(),
      ContentType: this.model.contentType
    };

    this.saving = true;

    this.materialService.addMaterial(payload).subscribe(
      (res: any) => {
        this.saving = false;

        const status = res?.status;
        const ok = status ? (status === 200 || status === 201 || status === 204) : true;

        if (ok) {
          this.confirmType = 'success';
          this.confirmMessage = 'Successfully Added!';
        } else {
          this.confirmType = 'error';
          this.confirmMessage = 'Failed to add material';
        }

        this.confirmBoxOpen = true;
      },
      (err: any) => {
        this.saving = false;

        const status = err?.status;
        const ok = status === 200 || status === 201 || status === 204;

        if (ok) {
          this.confirmType = 'success';
          this.confirmMessage = 'Successfully Added!';
        } else {
          this.confirmType = 'error';
          this.confirmMessage = 'Failed to add material';
        }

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