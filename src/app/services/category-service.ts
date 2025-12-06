import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Icatogeries } from '../models/icatogeries';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {

  constructor(private http: HttpClient) {}

  getAllCategories(): Observable<Icatogeries[]> {
    return this.http.get<Icatogeries[]>(`${environment.baseURl}/categories`);
  }

  getCategoryById(id: number): Observable<Icatogeries> {
    return this.http.get<Icatogeries>(`${environment.baseURl}/categories/${id}`);
  }
}
