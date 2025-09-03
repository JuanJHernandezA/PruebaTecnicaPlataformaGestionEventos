export interface Event {
  id?: number;
  nombre: string;
  descripcion?: string;
  fecha_inicio: Date;
  fecha_fin: Date;
  created_at?: Date;
  updated_at?: Date;
}

export interface CreateEventRequest {
  nombre: string;
  descripcion?: string;
  fecha_inicio: string;
  fecha_fin: string;
}

export interface UpdateEventRequest {
  nombre?: string;
  descripcion?: string;
  fecha_inicio?: string;
  fecha_fin?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message: string;
  error?: string;
}

// DTOs para validaciones avanzadas
export interface EventValidationDTO {
  fecha_inicio: Date;
  fecha_fin: Date;
  capacidad: number;
  precio?: number;
}

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}
