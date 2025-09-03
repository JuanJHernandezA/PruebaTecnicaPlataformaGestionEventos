export interface Ponencia {
    id?: number;
    titulo: string;
    descripcion: string;
    ponente: string;
    fecha_inicio: Date;
    fecha_fin: Date;
    duracion_minutos: number;
    sala: string;
    capacidad_maxima: number;
    evento_id: number;
    created_at?: Date;
    updated_at?: Date;
}
export interface CreatePonenciaRequest {
    titulo: string;
    descripcion: string;
    ponente: string;
    fecha_inicio: string;
    fecha_fin: string;
    duracion_minutos: number;
    sala: string;
    capacidad_maxima: number;
    evento_id: number;
}
export interface UpdatePonenciaRequest {
    titulo?: string;
    descripcion?: string;
    ponente?: string;
    fecha_inicio?: string;
    fecha_fin?: string;
    duracion_minutos?: number;
    sala?: string;
    capacidad_maxima?: number;
}
export interface EventoConPonencias {
    evento: Event;
    ponencias: Ponencia[];
}
export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    message: string;
    error?: string;
}
import { Event } from './Event';
//# sourceMappingURL=Ponencia.d.ts.map