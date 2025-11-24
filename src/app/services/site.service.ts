import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Site } from '../models/site';

@Injectable({
  providedIn: 'root'
})
export class SiteService {
  private apiUrl = 'http://localhost:8000/api/sites'; // Cambiar por la URL de tu backend Django

  private httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
    })
  };

  constructor(private http: HttpClient) {}

  // Obtener todos los sitios
  getSites(): Observable<Site[]> {
    // Por ahora retornamos datos de ejemplo, luego conectarás con tu backend
    return of([
      {
        id: 1,
        name: 'KidsFun y Fiestas Infantiles',
        domain: 'kidsfunyfiestasinfantiles.com',
        url: 'https://kidsfunyfiestasinfantiles.com',
        enabled: true,
        description: 'Sitio web principal de KidsFun',
        status: 'online',
        lastDeploy: '2025-11-24T01:20:00Z',
        serverIp: '66.179.82.132',
        projectPath: '/var/www/kidsfun_django'
      }
    ]);
    
    // Cuando tengas el backend, descomenta esto:
    // return this.http.get<Site[]>(this.apiUrl, this.httpOptions);
  }

  // Actualizar estado de un sitio (habilitar/deshabilitar)
  updateSiteStatus(siteId: number, enabled: boolean): Observable<Site> {
    // Por ahora retornamos un mock, luego conectarás con tu backend
    return of({
      id: siteId,
      name: 'KidsFun y Fiestas Infantiles',
      domain: 'kidsfunyfiestasinfantiles.com',
      url: 'https://kidsfunyfiestasinfantiles.com',
      enabled: enabled,
      status: enabled ? 'online' : 'offline'
    } as Site);
    
    // Cuando tengas el backend, descomenta esto:
    // return this.http.patch<Site>(
    //   `${this.apiUrl}/${siteId}/`,
    //   { enabled },
    //   this.httpOptions
    // );
  }

  // Obtener un sitio por ID
  getSiteById(id: number): Observable<Site> {
    return this.getSites().pipe(
      map(sites => sites.find(site => site.id === id)!)
    );
  }
}
