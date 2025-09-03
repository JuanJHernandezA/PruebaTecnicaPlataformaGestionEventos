import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Event, CreateEventRequest, UpdateEventRequest, ApiResponse } from '../models/event.model';

@Injectable({
  providedIn: 'root'
})
export class EventService {
  private apiUrl = 'http://localhost:3000/api/eventos';

  constructor(private http: HttpClient) { }

  // Obtener todos los eventos
  getEvents(): Observable<Event[]> {
    return this.http.get<ApiResponse<Event[]>>(this.apiUrl).pipe(
      map(response => {
        if (response.success && response.data) {
          return response.data.map(event => ({
            ...event,
            fecha_inicio: new Date(event.fecha_inicio),
            fecha_fin: new Date(event.fecha_fin),
            created_at: event.created_at ? new Date(event.created_at) : undefined,
            updated_at: event.updated_at ? new Date(event.updated_at) : undefined
          }));
        }
        throw new Error(response.message || 'Error al obtener eventos');
      })
    );
  }

  // Obtener evento por ID
  getEventById(id: number): Observable<Event> {
    return this.http.get<ApiResponse<Event>>(`${this.apiUrl}/${id}`).pipe(
      map(response => {
        if (response.success && response.data) {
          return {
            ...response.data,
            fecha_inicio: new Date(response.data.fecha_inicio),
            fecha_fin: new Date(response.data.fecha_fin),
            created_at: response.data.created_at ? new Date(response.data.created_at) : undefined,
            updated_at: response.data.updated_at ? new Date(response.data.updated_at) : undefined
          };
        }
        throw new Error(response.message || 'Error al obtener evento');
      })
    );
  }

  // Crear nuevo evento
  createEvent(eventData: CreateEventRequest): Observable<Event> {
    return this.http.post<ApiResponse<Event>>(this.apiUrl, eventData).pipe(
      map(response => {
        if (response.success && response.data) {
          return {
            ...response.data,
            fecha_inicio: new Date(response.data.fecha_inicio),
            fecha_fin: new Date(response.data.fecha_fin),
            created_at: response.data.created_at ? new Date(response.data.created_at) : undefined,
            updated_at: response.data.updated_at ? new Date(response.data.updated_at) : undefined
          };
        }
        throw new Error(response.message || 'Error al crear evento');
      })
    );
  }

  // Actualizar evento
  updateEvent(id: number, eventData: UpdateEventRequest): Observable<Event> {
    return this.http.put<ApiResponse<Event>>(`${this.apiUrl}/${id}`, eventData).pipe(
      map(response => {
        if (response.success && response.data) {
          return {
            ...response.data,
            fecha_inicio: new Date(response.data.fecha_inicio),
            fecha_fin: new Date(response.data.fecha_fin),
            created_at: response.data.created_at ? new Date(response.data.created_at) : undefined,
            updated_at: response.data.updated_at ? new Date(response.data.updated_at) : undefined
          };
        }
        throw new Error(response.message || 'Error al actualizar evento');
      })
    );
  }

  // Eliminar evento
  deleteEvent(id: number): Observable<boolean> {
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/${id}`).pipe(
      map(response => {
        if (response.success) {
          return true;
        }
        throw new Error(response.message || 'Error al eliminar evento');
      })
    );
  }
}
