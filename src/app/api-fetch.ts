import { Injectable } from '@angular/core';
import {Observable} from 'rxjs';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ApiFetch {

  constructor(private http: HttpClient) {
  }

  urlPath: string = 'data.json';


  getData(): Observable<any> {
    return this.http.get<any>(this.urlPath);
  }

}
