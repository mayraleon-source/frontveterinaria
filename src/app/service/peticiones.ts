import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PeticionService {
  // En esta ocasión trabajaremos siempre contra Cloudflare (producción)
  private apiUrl: string = 'https://backveterinaria.cyberuli08.workers.dev';

  constructor(private http: HttpClient, @Inject(PLATFORM_ID) private platformId: any) {
    // No hacemos lógica de entorno: forzamos cloud
    this.apiUrl = 'https://backveterinaria.cyberuli08.workers.dev';
  }

  getData(url: string): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.get<any>(`${this.apiUrl}/${url}`, { headers, withCredentials: true } );  // URL completa y datos para la petición POST
  }

  postData(url: string, data: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post<any>(`${this.apiUrl}/${url}`, data, { headers, withCredentials: true } );  // URL completa y datos para la petición POST
  }

  // Método para editar (PUT)
  putData(url: string, data: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.put<any>(`${this.apiUrl}/${url}`, data, { headers, withCredentials: true });
  }
  
  // Método para eliminar (DELETE)
  deleteData(url: string): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.delete<any>(`${this.apiUrl}/${url}`, { headers, withCredentials: true });
  }
}