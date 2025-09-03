import { Request, Response } from 'express';
import { PonenciaService } from '../services/ponenciaService';
import { CreatePonenciaRequest, UpdatePonenciaRequest, ApiResponse } from '../models/Ponencia';

export class PonenciaController {
  private ponenciaService: PonenciaService;

  constructor() {
    this.ponenciaService = new PonenciaService();
  }

  // GET /api/ponencias - Obtener todas las ponencias
  async getAllPonencias(req: Request, res: Response): Promise<void> {
    try {
      const ponencias = await this.ponenciaService.getAllPonencias();
      
      const response: ApiResponse<any> = {
        success: true,
        data: ponencias,
        message: 'Ponencias obtenidas exitosamente'
      };
      
      res.status(200).json(response);
    } catch (error: any) {
      console.error('Error en getAllPonencias:', error);
      
      const response: ApiResponse<null> = {
        success: false,
        message: error.message || 'Error interno del servidor',
        error: error.message
      };
      
      res.status(500).json(response);
    }
  }

  // GET /api/ponencias/:id - Obtener ponencia por ID
  async getPonenciaById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      
      if (isNaN(id)) {
        const response: ApiResponse<null> = {
          success: false,
          message: 'ID de ponencia inválido',
          error: 'ID debe ser un número válido'
        };
        res.status(400).json(response);
        return;
      }

      const ponencia = await this.ponenciaService.getPonenciaById(id);
      
      const response: ApiResponse<any> = {
        success: true,
        data: ponencia,
        message: 'Ponencia obtenida exitosamente'
      };
      
      res.status(200).json(response);
    } catch (error: any) {
      console.error('Error en getPonenciaById:', error);
      
      if (error.message === 'Ponencia no encontrada') {
        const response: ApiResponse<null> = {
          success: false,
          message: 'Ponencia no encontrada',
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

  // GET /api/ponencias/evento/:eventoId - Obtener ponencias por evento
  async getPonenciasByEvento(req: Request, res: Response): Promise<void> {
    try {
      const eventoId = parseInt(req.params.eventoId);
      
      if (isNaN(eventoId)) {
        const response: ApiResponse<null> = {
          success: false,
          message: 'ID de evento inválido',
          error: 'ID debe ser un número válido'
        };
        res.status(400).json(response);
        return;
      }

      const ponencias = await this.ponenciaService.getPonenciasByEvento(eventoId);
      
      const response: ApiResponse<any> = {
        success: true,
        data: ponencias,
        message: 'Ponencias del evento obtenidas exitosamente'
      };
      
      res.status(200).json(response);
    } catch (error: any) {
      console.error('Error en getPonenciasByEvento:', error);
      
      const response: ApiResponse<null> = {
        success: false,
        message: error.message || 'Error interno del servidor',
        error: error.message
      };
      
      res.status(500).json(response);
    }
  }

  // POST /api/ponencias - Crear nueva ponencia
  async createPonencia(req: Request, res: Response): Promise<void> {
    try {
      const ponenciaData: CreatePonenciaRequest = req.body;
      
      // Validaciones básicas
      if (!ponenciaData.titulo || !ponenciaData.evento_id) {
        const response: ApiResponse<null> = {
          success: false,
          message: 'Datos incompletos',
          error: 'Título y evento_id son requeridos'
        };
        res.status(400).json(response);
        return;
      }

      const newPonencia = await this.ponenciaService.createPonencia(ponenciaData);
      
      const response: ApiResponse<any> = {
        success: true,
        data: newPonencia,
        message: 'Ponencia creada exitosamente'
      };
      
      res.status(201).json(response);
    } catch (error: any) {
      console.error('Error en createPonencia:', error);
      
      if (error.message.includes('El evento especificado no existe')) {
        const response: ApiResponse<null> = {
          success: false,
          message: 'Evento no encontrado',
          error: error.message
        };
        res.status(404).json(response);
        return;
      }
      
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

  // PUT /api/ponencias/:id - Actualizar ponencia
  async updatePonencia(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      
      if (isNaN(id)) {
        const response: ApiResponse<null> = {
          success: false,
          message: 'ID de ponencia inválido',
          error: 'ID debe ser un número válido'
        };
        res.status(400).json(response);
        return;
      }

      const ponenciaData: UpdatePonenciaRequest = req.body;
      
      if (Object.keys(ponenciaData).length === 0) {
        const response: ApiResponse<null> = {
          success: false,
          message: 'No se proporcionaron datos para actualizar',
          error: 'Se requiere al menos un campo para actualizar'
        };
        res.status(400).json(response);
        return;
      }

      const updatedPonencia = await this.ponenciaService.updatePonencia(id, ponenciaData);
      
      const response: ApiResponse<any> = {
        success: true,
        data: updatedPonencia,
        message: 'Ponencia actualizada exitosamente'
      };
      
      res.status(200).json(response);
    } catch (error: any) {
      console.error('Error en updatePonencia:', error);
      
      if (error.message === 'Ponencia no encontrada') {
        const response: ApiResponse<null> = {
          success: false,
          message: 'Ponencia no encontrada',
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

  // DELETE /api/ponencias/:id - Eliminar ponencia
  async deletePonencia(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      
      if (isNaN(id)) {
        const response: ApiResponse<null> = {
          success: false,
          message: 'ID de ponencia inválido',
          error: 'ID debe ser un número válido'
        };
        res.status(400).json(response);
        return;
      }

      await this.ponenciaService.deletePonencia(id);
      
      const response: ApiResponse<null> = {
        success: true,
        message: 'Ponencia eliminada exitosamente'
      };
      
      res.status(200).json(response);
    } catch (error: any) {
      console.error('Error en deletePonencia:', error);
      
      if (error.message === 'Ponencia no encontrada') {
        const response: ApiResponse<null> = {
          success: false,
          message: 'Ponencia no encontrada',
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

  // GET /api/ponencias/ponente/:ponente - Obtener ponencias por ponente
  async getPonenciasByPonente(req: Request, res: Response): Promise<void> {
    try {
      const ponente = req.params.ponente;
      
      if (!ponente || ponente.trim().length === 0) {
        const response: ApiResponse<null> = {
          success: false,
          message: 'Nombre de ponente requerido',
          error: 'El parámetro ponente no puede estar vacío'
        };
        res.status(400).json(response);
        return;
      }

      const ponencias = await this.ponenciaService.getPonenciasByPonente(ponente);
      
      const response: ApiResponse<any> = {
        success: true,
        data: ponencias,
        message: 'Ponencias del ponente obtenidas exitosamente'
      };
      
      res.status(200).json(response);
    } catch (error: any) {
      console.error('Error en getPonenciasByPonente:', error);
      
      const response: ApiResponse<null> = {
        success: false,
        message: error.message || 'Error interno del servidor',
        error: error.message
      };
      
      res.status(500).json(response);
    }
  }

  // GET /api/ponencias/sala/:sala - Obtener ponencias por sala
  async getPonenciasBySala(req: Request, res: Response): Promise<void> {
    try {
      const sala = req.params.sala;
      
      if (!sala || sala.trim().length === 0) {
        const response: ApiResponse<null> = {
          success: false,
          message: 'Nombre de sala requerido',
          error: 'El parámetro sala no puede estar vacío'
        };
        res.status(400).json(response);
        return;
      }

      const ponencias = await this.ponenciaService.getPonenciasBySala(sala);
      
      const response: ApiResponse<any> = {
        success: true,
        data: ponencias,
        message: 'Ponencias de la sala obtenidas exitosamente'
      };
      
      res.status(200).json(response);
    } catch (error: any) {
      console.error('Error en getPonenciasBySala:', error);
      
      const response: ApiResponse<null> = {
        success: false,
        message: error.message || 'Error interno del servidor',
        error: error.message
      };
      
      res.status(500).json(response);
    }
  }

  // GET /api/ponencias/verificar-disponibilidad - Verificar disponibilidad de sala
  async verificarDisponibilidadSala(req: Request, res: Response): Promise<void> {
    try {
      const { sala, fecha_inicio, fecha_fin, ponencia_id } = req.query;
      
      if (!sala || !fecha_inicio || !fecha_fin) {
        const response: ApiResponse<null> = {
          success: false,
          message: 'Parámetros incompletos',
          error: 'sala, fecha_inicio y fecha_fin son requeridos'
        };
        res.status(400).json(response);
        return;
      }

      const disponibilidad = await this.ponenciaService.verificarDisponibilidadSala(
        sala as string,
        new Date(fecha_inicio as string),
        new Date(fecha_fin as string),
        ponencia_id ? parseInt(ponencia_id as string) : undefined
      );
      
      const response: ApiResponse<any> = {
        success: true,
        data: { disponible: disponibilidad },
        message: disponibilidad ? 'Sala disponible' : 'Sala no disponible'
      };
      
      res.status(200).json(response);
    } catch (error: any) {
      console.error('Error en verificarDisponibilidadSala:', error);
      
      const response: ApiResponse<null> = {
        success: false,
        message: error.message || 'Error interno del servidor',
        error: error.message
      };
      
      res.status(500).json(response);
    }
  }
}
