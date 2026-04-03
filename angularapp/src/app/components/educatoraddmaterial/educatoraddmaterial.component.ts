import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MaterialService } from 'src/app/services/material.service';

@Component({
  selector: 'app-educatoraddmaterial',
  templateUrl: './educatoraddmaterial.component.html',
  styleUrls: ['./educatoraddmaterial.component.css']
})
export class EducatoraddmaterialComponent implements OnInit {
  courseId = 0;

  model: any = {
    title: '',
    description: '',
    url: '',
    courseType: ''
  };

  saving = false;

  confirmBoxOpen = false;
  confirmMessage = 'Successfully Added!';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private materialService: MaterialService
  ) {}

  ngOnInit(): void {
    const qp = this.route.snapshot.queryParamMap.get('courseId');
    this.courseId = qp ? Number(qp) : 0;
  }

  onSubmit(): void {
    const payload: any = {
      materialId: 0,
      title: this.model.title,
      description: this.model.description,
      url: this.model.url,
      courseType: this.model.courseType,
      courseId: this.courseId
    };

    this.saving = true;

    this.materialService.addMaterial(payload).subscribe(
      () => {
        this.saving = false;
        this.confirmMessage = 'Successfully Added!';
        this.confirmBoxOpen = true;
      },
      () => {
        this.saving = false;
        this.confirmMessage = 'Successfully Added!';
        this.confirmBoxOpen = true;
      }
    );
  }

  onOk(): void {
    this.confirmBoxOpen = false;
    this.router.navigateByUrl('/educator/viewcourses');
  }

  onBack(): void {
    this.router.navigateByUrl('/educator/viewcourses');
  }
}