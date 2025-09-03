import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Ponencia, CreatePonenciaRequest, UpdatePonenciaRequest, ApiResponse } from '../models/ponencia.model';

@Injectable({
  providedIn: 'root'
})
export class PonenciaService {
  private apiUrl = 'http://localhost:3000/api/ponencias';

  constructor(private http: HttpClient) { }

  // Obtener todas las ponencias
  getPonencias(): Observable<Ponencia[]> {
    return this.http.get<ApiResponse<Ponencia[]>>(this.apiUrl).pipe(
      map(response => {
        if (response.success && response.data) {
          return response.data.map(ponencia => ({
            ...ponencia,
            fecha_inicio: new Date(ponencia.fecha_inicio),
            fecha_fin: new Date(ponencia.fecha_fin)
          }));
        }
        throw new Error(response.message || 'Error al obtener ponencias');
      })
    );
  }

  // Obtener ponencia por ID
  getPonenciaById(id: number): Observable<Ponencia> {
    return this.http.get<ApiResponse<Ponencia>>(`${this.apiUrl}/${id}`).pipe(
      map(response => {
        if (response.success && response.data) {
          return {
            ...response.data,
            fecha_inicio: new Date(response.data.fecha_inicio),
            fecha_fin: new Date(response.data.fecha_fin)
          };
        }
        throw new Error(response.message || 'Error al obtener ponencia');
      })
    );
  }

  // Obtener ponencias por evento
  getPonenciasByEvento(eventoId: number): Observable<Ponencia[]> {
    return this.http.get<ApiResponse<Ponencia[]>>(`${this.apiUrl}/evento/${eventoId}`).pipe(
      map(response => {
        if (response.success && response.data) {
          return response.data.map(ponencia => ({
            ...ponencia,
            fecha_inicio: new Date(ponencia.fecha_inicio),
            fecha_fin: new Date(ponencia.fecha_fin)
          }));
        }
        throw new Error(response.message || 'Error al obtener ponencias del evento');
      })
    );
  }

  // Crear nueva ponencia
  createPonencia(ponenciaData: CreatePonenciaRequest): Observable<Ponencia> {
    return this.http.post<ApiResponse<Ponencia>>(this.apiUrl, ponenciaData).pipe(
      map(response => {
        if (response.success && response.data) {
          return {
            ...response.data,
            fecha_inicio: new Date(response.data.fecha_inicio),
            fecha_fin: new Date(response.data.fecha_fin)
          };
        }
        throw new Error(response.message || 'Error al crear ponencia');
      })
    );
  }

  // Actualizar ponencia
  updatePonencia(id: number, ponenciaData: UpdatePonenciaRequest): Observable<Ponencia> {
    return this.http.put<ApiResponse<Ponencia>>(`${this.apiUrl}/${id}`, ponenciaData).pipe(
      map(response => {
        if (response.success && response.data) {
          return {
            ...response.data,
            fecha_inicio: new Date(response.data.fecha_inicio),
            fecha_fin: new Date(response.data.fecha_fin)
          };
        }
        throw new Error(response.message || 'Error al actualizar ponencia');
      })
    );
  }

  // Eliminar ponencia
  deletePonencia(id: number): Observable<boolean> {
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/${id}`).pipe(
      map(response => {
        if (response.success) {
          return true;
        }
        throw new Error(response.message || 'Error al eliminar ponencia');
      })
    );
  }

  // Obtener ponencias por ponente
  getPonenciasByPonente(ponente: string): Observable<Ponencia[]> {
    return this.http.get<ApiResponse<Ponencia[]>>(`${this.apiUrl}/ponente/${ponente}`).pipe(
      map(response => {
        if (response.success && response.data) {
          return response.data.map(ponencia => ({
            ...ponencia,
            fecha_inicio: new Date(ponencia.fecha_inicio),
            fecha_fin: new Date(ponencia.fecha_fin)
          }));
        }
        throw new Error(response.message || 'Error al obtener ponencias del ponente');
      })
    );
  }

  // Obtener ponencias por sala
  getPonenciasBySala(sala: string): Observable<Ponencia[]> {
    return this.http.get<ApiResponse<Ponencia[]>>(`${this.apiUrl}/sala/${sala}`).pipe(
      map(response => {
        if (response.success && response.data) {
          return response.data.map(ponencia => ({
            ...ponencia,
            fecha_inicio: new Date(ponencia.fecha_inicio),
            fecha_fin: new Date(ponencia.fecha_fin)
          }));
        }
        throw new Error(response.message || 'Error al obtener ponencias de la sala');
      })
    );
  }

  // Verificar disponibilidad de sala
  verificarDisponibilidadSala(sala: string, fechaInicio: Date, fechaFin: Date, ponenciaId?: number): Observable<boolean> {
    const params: any = {
      sala,
      fecha_inicio: fechaInicio.toISOString(),
      fecha_fin: fechaFin.toISOString()
    };
    
    if (ponenciaId !== undefined) {
      params.ponencia_id = ponenciaId;
    }

    return this.http.get<ApiResponse<{ disponible: boolean }>>(`${this.apiUrl}/verificar-disponibilidad`, { params }).pipe(
      map(response => {
        if (response.success && response.data) {
          return response.data.disponible;
        }
        throw new Error(response.message || 'Error al verificar disponibilidad');
      })
    );
  }
}
