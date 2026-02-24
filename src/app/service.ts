import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Service {

  constructor(http: HttpClient) {
    this.http = http;
  }
   private readonly apiUrl = 'https://fakestoreapi.com/Products';
   private readonly http: HttpClient;
  

  getdata<T>(): Observable<T> {
    return this.http.get<T>(this.apiUrl);}

  postdata<T>(data: T): Observable<T> {
   return this.http.post<T>(this.apiUrl, data);
  }
}