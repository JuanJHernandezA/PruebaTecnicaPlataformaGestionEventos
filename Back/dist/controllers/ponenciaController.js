"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PonenciaController = void 0;
const ponenciaService_1 = require("../services/ponenciaService");
class PonenciaController {
    constructor() {
        this.ponenciaService = new ponenciaService_1.PonenciaService();
    }
    // GET /api/ponencias - Obtener todas las ponencias
    async getAllPonencias(req, res) {
        try {
            const ponencias = await this.ponenciaService.getAllPonencias();
            const response = {
                success: true,
                data: ponencias,
                message: 'Ponencias obtenidas exitosamente'
            };
            res.status(200).json(response);
        }
        catch (error) {
            console.error('Error en getAllPonencias:', error);
            const response = {
                success: false,
                message: error.message || 'Error interno del servidor',
                error: error.message
            };
            res.status(500).json(response);
        }
    }
    // GET /api/ponencias/:id - Obtener ponencia por ID
    async getPonenciaById(req, res) {
        try {
            const id = parseInt(req.params.id);
            if (isNaN(id)) {
                const response = {
                    success: false,
                    message: 'ID de ponencia inválido',
                    error: 'ID debe ser un número válido'
                };
                res.status(400).json(response);
                return;
            }
            const ponencia = await this.ponenciaService.getPonenciaById(id);
            const response = {
                success: true,
                data: ponencia,
                message: 'Ponencia obtenida exitosamente'
            };
            res.status(200).json(response);
        }
        catch (error) {
            console.error('Error en getPonenciaById:', error);
            if (error.message === 'Ponencia no encontrada') {
                const response = {
                    success: false,
                    message: 'Ponencia no encontrada',
                    error: error.message
                };
                res.status(404).json(response);
                return;
            }
            const response = {
                success: false,
                message: error.message || 'Error interno del servidor',
                error: error.message
            };
            res.status(500).json(response);
        }
    }
    // GET /api/ponencias/evento/:eventoId - Obtener ponencias por evento
    async getPonenciasByEvento(req, res) {
        try {
            const eventoId = parseInt(req.params.eventoId);
            if (isNaN(eventoId)) {
                const response = {
                    success: false,
                    message: 'ID de evento inválido',
                    error: 'ID debe ser un número válido'
                };
                res.status(400).json(response);
                return;
            }
            const ponencias = await this.ponenciaService.getPonenciasByEvento(eventoId);
            const response = {
                success: true,
                data: ponencias,
                message: 'Ponencias del evento obtenidas exitosamente'
            };
            res.status(200).json(response);
        }
        catch (error) {
            console.error('Error en getPonenciasByEvento:', error);
            const response = {
                success: false,
                message: error.message || 'Error interno del servidor',
                error: error.message
            };
            res.status(500).json(response);
        }
    }
    // POST /api/ponencias - Crear nueva ponencia
    async createPonencia(req, res) {
        try {
            const ponenciaData = req.body;
            // Validaciones básicas
            if (!ponenciaData.titulo || !ponenciaData.evento_id) {
                const response = {
                    success: false,
                    message: 'Datos incompletos',
                    error: 'Título y evento_id son requeridos'
                };
                res.status(400).json(response);
                return;
            }
            const newPonencia = await this.ponenciaService.createPonencia(ponenciaData);
            const response = {
                success: true,
                data: newPonencia,
                message: 'Ponencia creada exitosamente'
            };
            res.status(201).json(response);
        }
        catch (error) {
            console.error('Error en createPonencia:', error);
            if (error.message.includes('El evento especificado no existe')) {
                const response = {
                    success: false,
                    message: 'Evento no encontrado',
                    error: error.message
                };
                res.status(404).json(response);
                return;
            }
            if (error.message.includes('fecha de fin debe ser posterior')) {
                const response = {
                    success: false,
                    message: 'Datos de fecha inválidos',
                    error: error.message
                };
                res.status(400).json(response);
                return;
            }
            const response = {
                success: false,
                message: error.message || 'Error interno del servidor',
                error: error.message
            };
            res.status(500).json(response);
        }
    }
    // PUT /api/ponencias/:id - Actualizar ponencia
    async updatePonencia(req, res) {
        try {
            const id = parseInt(req.params.id);
            if (isNaN(id)) {
                const response = {
                    success: false,
                    message: 'ID de ponencia inválido',
                    error: 'ID debe ser un número válido'
                };
                res.status(400).json(response);
                return;
            }
            const ponenciaData = req.body;
            if (Object.keys(ponenciaData).length === 0) {
                const response = {
                    success: false,
                    message: 'No se proporcionaron datos para actualizar',
                    error: 'Se requiere al menos un campo para actualizar'
                };
                res.status(400).json(response);
                return;
            }
            const updatedPonencia = await this.ponenciaService.updatePonencia(id, ponenciaData);
            const response = {
                success: true,
                data: updatedPonencia,
                message: 'Ponencia actualizada exitosamente'
            };
            res.status(200).json(response);
        }
        catch (error) {
            console.error('Error en updatePonencia:', error);
            if (error.message === 'Ponencia no encontrada') {
                const response = {
                    success: false,
                    message: 'Ponencia no encontrada',
                    error: error.message
                };
                res.status(404).json(response);
                return;
            }
            const response = {
                success: false,
                message: error.message || 'Error interno del servidor',
                error: error.message
            };
            res.status(500).json(response);
        }
    }
    // DELETE /api/ponencias/:id - Eliminar ponencia
    async deletePonencia(req, res) {
        try {
            const id = parseInt(req.params.id);
            if (isNaN(id)) {
                const response = {
                    success: false,
                    message: 'ID de ponencia inválido',
                    error: 'ID debe ser un número válido'
                };
                res.status(400).json(response);
                return;
            }
            await this.ponenciaService.deletePonencia(id);
            const response = {
                success: true,
                message: 'Ponencia eliminada exitosamente'
            };
            res.status(200).json(response);
        }
        catch (error) {
            console.error('Error en deletePonencia:', error);
            if (error.message === 'Ponencia no encontrada') {
                const response = {
                    success: false,
                    message: 'Ponencia no encontrada',
                    error: error.message
                };
                res.status(404).json(response);
                return;
            }
            const response = {
                success: false,
                message: error.message || 'Error interno del servidor',
                error: error.message
            };
            res.status(500).json(response);
        }
    }
    // GET /api/ponencias/ponente/:ponente - Obtener ponencias por ponente
    async getPonenciasByPonente(req, res) {
        try {
            const ponente = req.params.ponente;
            if (!ponente || ponente.trim().length === 0) {
                const response = {
                    success: false,
                    message: 'Nombre de ponente requerido',
                    error: 'El parámetro ponente no puede estar vacío'
                };
                res.status(400).json(response);
                return;
            }
            const ponencias = await this.ponenciaService.getPonenciasByPonente(ponente);
            const response = {
                success: true,
                data: ponencias,
                message: 'Ponencias del ponente obtenidas exitosamente'
            };
            res.status(200).json(response);
        }
        catch (error) {
            console.error('Error en getPonenciasByPonente:', error);
            const response = {
                success: false,
                message: error.message || 'Error interno del servidor',
                error: error.message
            };
            res.status(500).json(response);
        }
    }
    // GET /api/ponencias/sala/:sala - Obtener ponencias por sala
    async getPonenciasBySala(req, res) {
        try {
            const sala = req.params.sala;
            if (!sala || sala.trim().length === 0) {
                const response = {
                    success: false,
                    message: 'Nombre de sala requerido',
                    error: 'El parámetro sala no puede estar vacío'
                };
                res.status(400).json(response);
                return;
            }
            const ponencias = await this.ponenciaService.getPonenciasBySala(sala);
            const response = {
                success: true,
                data: ponencias,
                message: 'Ponencias de la sala obtenidas exitosamente'
            };
            res.status(200).json(response);
        }
        catch (error) {
            console.error('Error en getPonenciasBySala:', error);
            const response = {
                success: false,
                message: error.message || 'Error interno del servidor',
                error: error.message
            };
            res.status(500).json(response);
        }
    }
    // GET /api/ponencias/verificar-disponibilidad - Verificar disponibilidad de sala
    async verificarDisponibilidadSala(req, res) {
        try {
            const { sala, fecha_inicio, fecha_fin, ponencia_id } = req.query;
            if (!sala || !fecha_inicio || !fecha_fin) {
                const response = {
                    success: false,
                    message: 'Parámetros incompletos',
                    error: 'sala, fecha_inicio y fecha_fin son requeridos'
                };
                res.status(400).json(response);
                return;
            }
            const disponibilidad = await this.ponenciaService.verificarDisponibilidadSala(sala, new Date(fecha_inicio), new Date(fecha_fin), ponencia_id ? parseInt(ponencia_id) : undefined);
            const response = {
                success: true,
                data: { disponible: disponibilidad },
                message: disponibilidad ? 'Sala disponible' : 'Sala no disponible'
            };
            res.status(200).json(response);
        }
        catch (error) {
            console.error('Error en verificarDisponibilidadSala:', error);
            const response = {
                success: false,
                message: error.message || 'Error interno del servidor',
                error: error.message
            };
            res.status(500).json(response);
        }
    }
}
exports.PonenciaController = PonenciaController;
//# sourceMappingURL=ponenciaController.js.map