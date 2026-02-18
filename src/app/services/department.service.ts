import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class DepartmentService {

  private baseUrl = 'http://localhost:5262/gateway/department';

  constructor(private http: HttpClient) { }

  getAll() {
    return this.http.get<any[]>(this.baseUrl);
  }

  getById(id: number) {
    return this.http.get(`${this.baseUrl}/${id}`);
  }

  add(dept: any) {
    return this.http.post(this.baseUrl, dept);
  }

  update(id: number, dept: any) {
    return this.http.put(`${this.baseUrl}/${id}`, dept);
  }

  delete(id: number) {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}

