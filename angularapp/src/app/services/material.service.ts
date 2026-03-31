import { Injectable } from '@angular/core';
import { Material } from '../models/material.model';
@Injectable({
  providedIn: 'root'
})
export class MaterialService {

  public apiUrl = 'http://localhost:8080';

  constructor() { }
}
