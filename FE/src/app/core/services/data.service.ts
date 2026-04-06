import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IAmbientePesca, IFiltros, IPescadores, ISalarios, ISelectedFilter } from '../../model/interfaces/excel-data';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private baseUrl = 'https://pescarte-api-bxarashqehbghsdh.eastus-01.azurewebsites.net';

  constructor(private httpClient: HttpClient) {}

  getFilters(): Observable<IFiltros> {
    return this.httpClient.get<IFiltros>(`${this.baseUrl}/get_filters`);
  }

  getPescadoresData(filters?: ISelectedFilter[]): Observable<IPescadores> {
    let httpParams = new HttpParams();
    
    if (filters) {
      filters.forEach(filter => {
        if (filter.filterLabel && filter.filterValue !== null) {
          httpParams = httpParams.set(filter.filterLabel, filter.filterValue);
        }
      });
    }

    return this.httpClient.get<IPescadores>(`${this.baseUrl}/get_total_pescadores`, { params: httpParams });
  }

  getSalarios(filters?: ISelectedFilter[]): Observable<ISalarios> {
    let httpParams = new HttpParams();
    
    if (filters) {
      filters.forEach(filter => {
        if (filter.filterLabel && filter.filterValue !== null) {
          httpParams = httpParams.set(filter.filterLabel, filter.filterValue);
        }
      });
    }

    return this.httpClient.get<ISalarios>(`${this.baseUrl}/get_total_rendimento`, { params: httpParams });
  }

  getAmbientePesca(filters?: ISelectedFilter[]): Observable<IAmbientePesca> {
    let httpParams = new HttpParams();
    
    if (filters) {
      filters.forEach(filter => {
        if (filter.filterLabel && filter.filterValue !== null) {
          httpParams = httpParams.set(filter.filterLabel, filter.filterValue);
        }
      });
    }

    console.log('Params:', httpParams);
    
    return this.httpClient.get<IAmbientePesca>(`${this.baseUrl}/get_total_agua`, { params: httpParams });
  }
}