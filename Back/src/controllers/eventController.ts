import { Request, Response } from 'express';
import { EventService } from '../services/eventService';
import { CreateEventRequest, UpdateEventRequest, ApiResponse } from '../models/Event';

export class EventController {
  private eventService: EventService;

  constructor() {
    this.eventService = new EventService();
  }

  // GET /api/eventos - Obtener todos los eventos
  async getAllEvents(req: Request, res: Response): Promise<void> {
    try {
      const events = await this.eventService.getAllEvents();
      
      const response: ApiResponse<any> = {
        success: true,
        data: events,
        message: 'Eventos obtenidos exitosamente'
      };
      
      res.status(200).json(response);
    } catch (error: any) {
      console.error('Error en getAllEvents:', error);
      
      const response: ApiResponse<null> = {
        success: false,
        message: error.message || 'Error interno del servidor',
        error: error.message
      };
      
      res.status(500).json(response);
    }
  }

  // GET /api/eventos/:id - Obtener evento por ID
  async getEventById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      
      if (isNaN(id)) {
        const response: ApiResponse<null> = {
          success: false,
          message: 'ID de evento inválido',
          error: 'ID debe ser un número válido'
        };
        res.status(400).json(response);
        return;
      }

      const event = await this.eventService.getEventById(id);
      
      const response: ApiResponse<any> = {
        success: true,
        data: event,
        message: 'Evento obtenido exitosamente'
      };
      
      res.status(200).json(response);
    } catch (error: any) {
      console.error('Error en getEventById:', error);
      
      if (error.message === 'Evento no encontrado') {
        const response: ApiResponse<null> = {
          success: false,
          message: 'Evento no encontrado',
          error: error.message
        };
        res.status(404).json(response);
        return;
      }
      
      const response: ApiResponse<null> = {
        success: false,
        message: error.message || 'Error interno del servidor',
        error: error.message
      };
      
      res.status(500).json(response);
    }
  }

  // POST /api/eventos - Crear nuevo evento
  async createEvent(req: Request, res: Response): Promise<void> {
    try {
      const eventData: CreateEventRequest = req.body;
      
      // Validaciones básicas
      if (!eventData.nombre || !eventData.fecha_inicio || !eventData.fecha_fin) {
        const response: ApiResponse<null> = {
          success: false,
          message: 'Datos incompletos',
          error: 'nombre, fecha_inicio y fecha_fin son requeridos'
        };
        res.status(400).json(response);
        return;
      }

      const newEvent = await this.eventService.createEvent(eventData);
      
      const response: ApiResponse<any> = {
        success: true,
        data: newEvent,
        message: 'Evento creado exitosamente'
      };
      
      res.status(201).json(response);
    } catch (error: any) {
      console.error('Error en createEvent:', error);
      
      if (error.message.includes('fecha de fin debe ser posterior')) {
        const response: ApiResponse<null> = {
          success: false,
          message: 'Datos de fecha inválidos',
          error: error.message
        };
        res.status(400).json(response);
        return;
      }
      
      const response: ApiResponse<null> = {
        success: false,
        message: error.message || 'Error interno del servidor',
        error: error.message
      };
      
      res.status(500).json(response);
    }
  }

  // PUT /api/eventos/:id - Actualizar evento
  async updateEvent(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      
      if (isNaN(id)) {
        const response: ApiResponse<null> = {
          success: false,
          message: 'ID de evento inválido',
          error: 'ID debe ser un número válido'
        };
        res.status(400).json(response);
        return;
      }

      const eventData: UpdateEventRequest = req.body;
      
      if (Object.keys(eventData).length === 0) {
        const response: ApiResponse<null> = {
          success: false,
          message: 'No se proporcionaron datos para actualizar',
          error: 'Se requiere al menos un campo para actualizar'
        };
        res.status(400).json(response);
        return;
      }

      const updatedEvent = await this.eventService.updateEvent(id, eventData);
      
      const response: ApiResponse<any> = {
        success: true,
        data: updatedEvent,
        message: 'Evento actualizado exitosamente'
      };
      
      res.status(200).json(response);
    } catch (error: any) {
      console.error('Error en updateEvent:', error);
      
      if (error.message === 'Evento no encontrado') {
        const response: ApiResponse<null> = {
          success: false,
          message: 'Evento no encontrado',
          error: error.message
        };
        res.status(404).json(response);
        return;
      }
      
      const response: ApiResponse<null> = {
        success: false,
        message: error.message || 'Error interno del servidor',
        error: error.message
      };
      
      res.status(500).json(response);
    }
  }

  // DELETE /api/eventos/:id - Eliminar evento
  async deleteEvent(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      
      if (isNaN(id)) {
        const response: ApiResponse<null> = {
          success: false,
          message: 'ID de evento inválido',
          error: 'ID debe ser un número válido'
        };
        res.status(400).json(response);
        return;
      }

      await this.eventService.deleteEvent(id);
      
      const response: ApiResponse<null> = {
        success: true,
        message: 'Evento eliminado exitosamente'
      };
      
      res.status(200).json(response);
    } catch (error: any) {
      console.error('Error en deleteEvent:', error);
      
      if (error.message === 'Evento no encontrado') {
        const response: ApiResponse<null> = {
          success: false,
          message: 'Evento no encontrado',
          error: error.message
        };
        res.status(404).json(response);
        return;
      }
      
      const response: ApiResponse<null> = {
        success: false,
        message: error.message || 'Error interno del servidor',
        error: error.message
      };
      
      res.status(500).json(response);
    }
  }
}
