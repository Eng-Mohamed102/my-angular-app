import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Iuser } from '../models/iuser';
import { Observable, retry } from 'rxjs';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class SignUp {

  headersProp = {};
  constructor(private http: HttpClient) {
    this.headersProp = {
      headers: new HttpHeaders({
        // 'Content-Type':'application/json',
        // "Auth"
      }),
    };
  }

  AddNewUser(userObj: Iuser): Observable<Iuser> {
    return this.http
      .post<Iuser>(`${environment.baseURl}/users`, userObj, this.headersProp)
      .pipe(retry(3));
  }
}
