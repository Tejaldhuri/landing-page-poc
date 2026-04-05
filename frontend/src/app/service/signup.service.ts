import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class signUpService {

  private baseUrl = 'http://localhost:5000/api/users';

  constructor(private http: HttpClient) {}

  signup(data:any) {
    return this.http.post(`${this.baseUrl}/signup`, data);
  }
}