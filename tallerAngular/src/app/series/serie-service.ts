import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Serie } from './serie';

import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class SerieService {

    constructor(private http: HttpClient) { }

    getSeries(): Observable<Serie[]> {
      return this.http.get<Serie[]>(environment.URL);
    }
}
