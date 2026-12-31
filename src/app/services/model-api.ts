import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Model } from '../models/model';
import { Provider } from '../models/provider';

@Injectable({
  providedIn: 'root',
})
export class ModelApi {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000';

  getModels(): Observable<Model[]> {
    return this.http.get<Model[]>(`${this.apiUrl}/models`);
  }

  getModel(id: string): Observable<Model> {
    return this.http.get<Model>(`${this.apiUrl}/models/${id}`);
  }

  getProviders(): Observable<Provider[]> {
    return this.http.get<Provider[]>(`${this.apiUrl}/providers`);
  }
}