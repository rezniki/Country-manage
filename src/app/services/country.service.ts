import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class CountryService {
  private apiUrl = 'http://localhost:3000/countries';

  constructor(private http: HttpClient) {}

  getCountries(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getCountry(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  addCountry(country: any): Observable<any> {
    return this.http.get<any[]>(this.apiUrl).pipe(
    map((countries) => {
      const maxId = countries.length
        ? Math.max(...countries.map(c => parseInt(c.id, 10) || 0))
        : 0;
      return { ...country, id: String(maxId + 1) };
    }),
    switchMap((newCountry) => this.http.post(this.apiUrl, newCountry))
  );
  }

  updateCountry(country: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${country.id}`, country);
  }

  deleteCountry(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
