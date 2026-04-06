import { Injectable } from '@angular/core';
import { Material } from '../models/material.model';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class MaterialService {
 
  public apiUrl = 'https://8080-dbdedceababaebceeafbfabbfffdeacfefabfc.premiumproject.examly.io';

  constructor(private  http: HttpClient) { }

  //Authorization with token Header
  private getHeaders()
  {
    return { headers: new HttpHeaders({
      'Authorization':`Bearer
      ${localStorage.getItem('token')}`
    })
  }
  }
//Get all material(student access)
  getAllMaterials():Observable<Material[]>
  {
    return this.http.get<Material[]>(`${this.apiUrl}/api/material`, 
    this.getHeaders());
  }

  getMaterialById(materialId: number):Observable<Material>
  {
    return this.http.get<Material>(`${this.apiUrl}/api/,material/${materialId},
    `,this.getHeaders());
  }

  getMaterialsByCourseId(courseId: number)
  {
    return this.http.get<Material[]>(`${this.apiUrl}/api/material/course/${courseId}`,
    this.getHeaders())
  }


  addMaterial(material: Material):Observable<Material>
  {
    return this.http.post<Material>(`${this.apiUrl}/api/material`,
    material,this.getHeaders()
    );
  }

  updateMaterial(materialId:number, material:Material):Observable<Material>
  {
    return this.http.put<Material>(`${this.apiUrl}/api/material/${materialId}`,material,
    this.getHeaders());
  }


  deleteMaterial(materialId: number)
  :Observable<any>
  {
    return this.http.delete(`${this.apiUrl}/api/material/${materialId}`,
    this.getHeaders()
    );
  }


}
