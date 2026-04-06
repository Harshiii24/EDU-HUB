import { Injectable } from '@angular/core';
import { Material } from '../models/material.model';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MaterialService {
 
  public apiUrl = 'https://8080-dbdedceababaebceeafbfabbfffdeacfefabfc.premiumproject.examly.io';

  constructor(private http: HttpClient) {}

  private getHeaders() {
    const token = localStorage.getItem('authToken');
    return {
      headers: new HttpHeaders({
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      })
    };
  }

  getAllMaterials(): Observable<Material[]> {
    return this.http.get<Material[]>(`${this.apiUrl}/api/material`, this.getHeaders());
  }

  getMaterialById(materialId: number): Observable<Material> {
    return this.http.get<Material>(`${this.apiUrl}/api/material/${materialId}`, this.getHeaders());
  }

  getMaterialsByCourseId(courseId: number): Observable<Material[]> {
    return this.http.get<Material[]>(`${this.apiUrl}/api/material/course/${courseId}`, this.getHeaders());
  }

  addMaterial(material: any): Observable<Material> {
    return this.http.post<Material>(`${this.apiUrl}/api/material`, material, {
      ...this.getHeaders(),
      responseType: 'json'
    });
  }

  updateMaterial(materialId: number, material: any): Observable<Material> {
    return this.http.put<Material>(`${this.apiUrl}/api/material/${materialId}`, material, {
      ...this.getHeaders(),
      responseType: 'json'
    });
  }

  deleteMaterial(materialId: number): Observable<HttpResponse<string>> {
    return this.http.delete(`${this.apiUrl}/api/material/${materialId}`, {
      ...this.getHeaders(),
      observe: 'response' as const,
      responseType: 'text' as const
    });
  }
}