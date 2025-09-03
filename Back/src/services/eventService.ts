import pool from '../config/database';
import { Event, CreateEventRequest, UpdateEventRequest, ApiResponse } from '../models/Event';

export class EventService {
  
  // Obtener todos los eventos
  async getAllEvents(): Promise<Event[]> {
    try {
      const query = 'SELECT * FROM eventos ORDER BY fecha_inicio DESC';
      const result = await pool.query(query);
      return result.rows.map(this.mapRowToEvent);
    } catch (error) {
      console.error('Error obteniendo eventos:', error);
      throw new Error('Error al obtener los eventos');
    }
  }

  // Obtener evento por ID
  async getEventById(id: number): Promise<Event> {
    try {
      const query = 'SELECT * FROM eventos WHERE id = $1';
      const result = await pool.query(query, [id]);
      
      if (result.rows.length === 0) {
        throw new Error('Evento no encontrado');
      }
      
      return this.mapRowToEvent(result.rows[0]);
    } catch (error) {
      console.error('Error obteniendo evento:', error);
      throw error;
    }
  }

  // Crear nuevo evento
  async createEvent(eventData: CreateEventRequest): Promise<Event> {
    try {
      // Validar que la fecha de fin sea posterior a la de inicio
      if (new Date(eventData.fecha_fin) <= new Date(eventData.fecha_inicio)) {
        throw new Error('La fecha de fin debe ser posterior a la fecha de inicio');
      }

      const query = `
        INSERT INTO eventos (nombre, descripcion, fecha_inicio, fecha_fin) 
        VALUES ($1, $2, $3, $4) 
        RETURNING *
      `;
      
      const values = [
        eventData.nombre,
        eventData.descripcion || null,
        eventData.fecha_inicio,
        eventData.fecha_fin
      ];

      const result = await pool.query(query, values);
      return this.mapRowToEvent(result.rows[0]);
    } catch (error) {
      console.error('Error creando evento:', error);
      throw error;
    }
  }

  // Actualizar evento
  async updateEvent(id: number, eventData: UpdateEventRequest): Promise<Event> {
    try {
      // Verificar que el evento existe
      const existingEvent = await this.getEventById(id);
      
      // Construir query dinámico
      const updateFields: string[] = [];
      const values: any[] = [];
      let paramCount = 1;

      if (eventData.nombre !== undefined) {
        updateFields.push(`nombre = $${paramCount++}`);
        values.push(eventData.nombre);
      }
      
      if (eventData.descripcion !== undefined) {
        updateFields.push(`descripcion = $${paramCount++}`);
        values.push(eventData.descripcion);
      }
      
      if (eventData.fecha_inicio !== undefined) {
        updateFields.push(`fecha_inicio = $${paramCount++}`);
        values.push(eventData.fecha_inicio);
      }
      
      if (eventData.fecha_fin !== undefined) {
        updateFields.push(`fecha_fin = $${paramCount++}`);
        values.push(eventData.fecha_fin);
      }

      if (updateFields.length === 0) {
        throw new Error('No se proporcionaron campos para actualizar');
      }

      // Agregar ID y timestamp
      values.push(id);
      updateFields.push(`updated_at = NOW()`);

      const query = `
        UPDATE eventos 
        SET ${updateFields.join(', ')} 
        WHERE id = $${paramCount} 
        RETURNING *
      `;

      const result = await pool.query(query, values);
      
      if (result.rows.length === 0) {
        throw new Error('Evento no encontrado');
      }

      return this.mapRowToEvent(result.rows[0]);
    } catch (error) {
      console.error('Error actualizando evento:', error);
      throw error;
    }
  }

  // Eliminar evento
  async deleteEvent(id: number): Promise<boolean> {
    try {
      const query = 'DELETE FROM eventos WHERE id = $1 RETURNING id';
      const result = await pool.query(query, [id]);
      
      if (result.rows.length === 0) {
        throw new Error('Evento no encontrado');
      }
      
      return true;
    } catch (error) {
      console.error('Error eliminando evento:', error);
      throw error;
    }
  }

  // Mapear fila de base de datos a objeto Event
  private mapRowToEvent(row: any): Event {
    return {
      id: row.id,
      nombre: row.nombre,
      descripcion: row.descripcion,
      fecha_inicio: new Date(row.fecha_inicio),
      fecha_fin: new Date(row.fecha_fin),
      created_at: row.created_at ? new Date(row.created_at) : undefined,
      updated_at: row.updated_at ? new Date(row.updated_at) : undefined
    };
  }
}
