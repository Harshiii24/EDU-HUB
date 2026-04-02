import { Component } from '@angular/core';
import { MaterialService } from '../../services/material.service';
import { Material } from '../../models/material.model';
@Component({
  selector: 'app-educatoraddmaterial',
  templateUrl: './educatoraddmaterial.component.html',
  styleUrls: ['./educatoraddmaterial.component.css']
})
export class EducatoraddmaterialComponent {

  material: Material = {
    Title: '',
    Description: '',
    URL: '',
    UploadDate: '',
    ContentType: ''
  };

  constructor(private materialService: MaterialService) {}

  addMaterial(): void {
    this.materialService.addMaterial(this.material).subscribe();
  }
}