"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PonenciaService = void 0;
const database_1 = __importDefault(require("../config/database"));
class PonenciaService {
    // Obtener todas las ponencias
    async getAllPonencias() {
        try {
            const query = `
        SELECT p.*, e.nombre as evento_nombre 
        FROM ponencias p 
        JOIN eventos e ON p.evento_id = e.id 
        ORDER BY p.created_at DESC
      `;
            const result = await database_1.default.query(query);
            return result.rows.map(this.mapRowToPonencia);
        }
        catch (error) {
            console.error('Error obteniendo ponencias:', error);
            throw new Error('Error al obtener las ponencias');
        }
    }
    // Obtener ponencia por ID
    async getPonenciaById(id) {
        try {
            const query = `
        SELECT p.*, e.nombre as evento_nombre 
        FROM ponencias p 
        JOIN eventos e ON p.evento_id = e.id 
        WHERE p.id = $1
      `;
            const result = await database_1.default.query(query, [id]);
            if (result.rows.length === 0) {
                throw new Error('Ponencia no encontrada');
            }
            return this.mapRowToPonencia(result.rows[0]);
        }
        catch (error) {
            console.error('Error obteniendo ponencia:', error);
            throw error;
        }
    }
    // Obtener ponencias por evento
    async getPonenciasByEvento(eventoId) {
        try {
            const query = `
        SELECT p.*, e.nombre as evento_nombre 
        FROM ponencias p 
        JOIN eventos e ON p.evento_id = e.id 
        WHERE p.evento_id = $1 
        ORDER BY p.fecha_inicio ASC
      `;
            const result = await database_1.default.query(query, [eventoId]);
            return result.rows.map(this.mapRowToPonencia);
        }
        catch (error) {
            console.error('Error obteniendo ponencias del evento:', error);
            throw new Error('Error al obtener las ponencias del evento');
        }
    }
    // Crear nueva ponencia
    async createPonencia(ponenciaData) {
        try {
            // Validar que el evento existe
            const eventoQuery = 'SELECT id FROM eventos WHERE id = $1';
            const eventoResult = await database_1.default.query(eventoQuery, [ponenciaData.evento_id]);
            if (eventoResult.rows.length === 0) {
                throw new Error('El evento especificado no existe');
            }
            // Validar que la fecha de fin sea posterior a la de inicio
            if (new Date(ponenciaData.fecha_fin) <= new Date(ponenciaData.fecha_inicio)) {
                throw new Error('La fecha de fin debe ser posterior a la fecha de inicio');
            }
            const query = `
        INSERT INTO ponencias (
          titulo, descripcion, ponente, fecha_inicio, fecha_fin, 
          duracion_minutos, sala, capacidad_maxima, evento_id
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) 
        RETURNING *
      `;
            const values = [
                ponenciaData.titulo,
                ponenciaData.descripcion,
                ponenciaData.ponente,
                ponenciaData.fecha_inicio,
                ponenciaData.fecha_fin,
                ponenciaData.duracion_minutos,
                ponenciaData.sala,
                ponenciaData.capacidad_maxima,
                ponenciaData.evento_id
            ];
            const result = await database_1.default.query(query, values);
            return this.mapRowToPonencia(result.rows[0]);
        }
        catch (error) {
            console.error('Error creando ponencia:', error);
            throw error;
        }
    }
    // Actualizar ponencia
    async updatePonencia(id, ponenciaData) {
        try {
            // Verificar que la ponencia existe
            const existingPonencia = await this.getPonenciaById(id);
            // Construir query dinámico
            const updateFields = [];
            const values = [];
            let paramCount = 1;
            if (ponenciaData.titulo !== undefined) {
                updateFields.push(`titulo = $${paramCount++}`);
                values.push(ponenciaData.titulo);
            }
            if (ponenciaData.descripcion !== undefined) {
                updateFields.push(`descripcion = $${paramCount++}`);
                values.push(ponenciaData.descripcion);
            }
            if (ponenciaData.ponente !== undefined) {
                updateFields.push(`ponente = $${paramCount++}`);
                values.push(ponenciaData.ponente);
            }
            if (ponenciaData.fecha_inicio !== undefined) {
                updateFields.push(`fecha_inicio = $${paramCount++}`);
                values.push(ponenciaData.fecha_inicio);
            }
            if (ponenciaData.fecha_fin !== undefined) {
                updateFields.push(`fecha_fin = $${paramCount++}`);
                values.push(ponenciaData.fecha_fin);
            }
            if (ponenciaData.duracion_minutos !== undefined) {
                updateFields.push(`duracion_minutos = $${paramCount++}`);
                values.push(ponenciaData.duracion_minutos);
            }
            if (ponenciaData.sala !== undefined) {
                updateFields.push(`sala = $${paramCount++}`);
                values.push(ponenciaData.sala);
            }
            if (ponenciaData.capacidad_maxima !== undefined) {
                updateFields.push(`capacidad_maxima = $${paramCount++}`);
                values.push(ponenciaData.capacidad_maxima);
            }
            if (updateFields.length === 0) {
                throw new Error('No se proporcionaron campos para actualizar');
            }
            // Agregar ID y timestamp
            values.push(id);
            updateFields.push(`updated_at = NOW()`);
            const query = `
        UPDATE ponencias 
        SET ${updateFields.join(', ')} 
        WHERE id = $${paramCount} 
        RETURNING *
      `;
            const result = await database_1.default.query(query, values);
            if (result.rows.length === 0) {
                throw new Error('Ponencia no encontrada');
            }
            return this.mapRowToPonencia(result.rows[0]);
        }
        catch (error) {
            console.error('Error actualizando ponencia:', error);
            throw error;
        }
    }
    // Eliminar ponencia
    async deletePonencia(id) {
        try {
            const query = 'DELETE FROM ponencias WHERE id = $1 RETURNING id';
            const result = await database_1.default.query(query, [id]);
            if (result.rows.length === 0) {
                throw new Error('Ponencia no encontrada');
            }
            return true;
        }
        catch (error) {
            console.error('Error eliminando ponencia:', error);
            throw error;
        }
    }
    // Obtener ponencias por ponente
    async getPonenciasByPonente(ponente) {
        try {
            const query = `
        SELECT p.*, e.nombre as evento_nombre 
        FROM ponencias p 
        JOIN eventos e ON p.evento_id = e.id 
        WHERE LOWER(p.ponente) LIKE LOWER($1) 
        ORDER BY p.fecha_inicio DESC
      `;
            const result = await database_1.default.query(query, [`%${ponente}%`]);
            return result.rows.map(this.mapRowToPonencia);
        }
        catch (error) {
            console.error('Error obteniendo ponencias del ponente:', error);
            throw new Error('Error al obtener las ponencias del ponente');
        }
    }
    // Obtener ponencias por sala
    async getPonenciasBySala(sala) {
        try {
            const query = `
        SELECT p.*, e.nombre as evento_nombre 
        FROM ponencias p 
        JOIN eventos e ON p.evento_id = e.id 
        WHERE LOWER(p.sala) LIKE LOWER($1) 
        ORDER BY p.fecha_inicio DESC
      `;
            const result = await database_1.default.query(query, [`%${sala}%`]);
            return result.rows.map(this.mapRowToPonencia);
        }
        catch (error) {
            console.error('Error obteniendo ponencias de la sala:', error);
            throw new Error('Error al obtener las ponencias de la sala');
        }
    }
    // Verificar disponibilidad de sala
    async verificarDisponibilidadSala(sala, fechaInicio, fechaFin, ponenciaId) {
        try {
            let query = `
        SELECT COUNT(*) as count 
        FROM ponencias 
        WHERE sala = $1 
        AND evento_id IN (
          SELECT id FROM eventos 
          WHERE fecha_inicio::date = $2::date
        )
        AND (
          (fecha_inicio < $3 AND fecha_fin > $2) OR
          (fecha_inicio < $4 AND fecha_fin > $3) OR
          (fecha_inicio >= $2 AND fecha_fin <= $4)
        )
      `;
            const values = [sala, fechaInicio, fechaInicio, fechaFin];
            if (ponenciaId) {
                query += ' AND id != $5';
                values.push(ponenciaId);
            }
            const result = await database_1.default.query(query, values);
            return parseInt(result.rows[0].count) === 0;
        }
        catch (error) {
            console.error('Error verificando disponibilidad de sala:', error);
            throw new Error('Error al verificar disponibilidad de sala');
        }
    }
    // Mapear fila de base de datos a objeto Ponencia
    mapRowToPonencia(row) {
        return {
            id: row.id,
            titulo: row.titulo,
            descripcion: row.descripcion,
            ponente: row.ponente,
            fecha_inicio: new Date(row.fecha_inicio),
            fecha_fin: new Date(row.fecha_fin),
            duracion_minutos: row.duracion_minutos,
            sala: row.sala,
            capacidad_maxima: row.capacidad_maxima,
            evento_id: row.evento_id,
            created_at: row.created_at ? new Date(row.created_at) : undefined,
            updated_at: row.updated_at ? new Date(row.updated_at) : undefined
        };
    }
}
exports.PonenciaService = PonenciaService;
//# sourceMappingURL=ponenciaService.js.map