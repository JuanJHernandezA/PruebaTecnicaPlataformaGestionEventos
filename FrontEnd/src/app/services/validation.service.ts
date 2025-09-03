import { Injectable } from '@angular/core';
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { EventValidationDTO, ValidationResult } from '../models/event.model';

@Injectable({
  providedIn: 'root'
})
export class ValidationService {

  constructor() { }

  // Validador personalizado para fecha de fin > fecha de inicio (eventos)
  fechaFinPosteriorInicio(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const fechaInicio = control.parent?.get('fecha_inicio')?.value;
      const fechaFin = control.value;

      if (!fechaInicio || !fechaFin) {
        return null;
      }

      const inicio = new Date(fechaInicio);
      const fin = new Date(fechaFin);

      if (fin <= inicio) {
        return { fechaFinInvalida: true };
      }

      return null;
    };
  }

  // Validador personalizado para fecha de fin > fecha de inicio (ponencias)
  fechaFinPosteriorInicioPonencia(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const fechaInicio = control.parent?.get('fecha_inicio')?.value;
      const fechaFin = control.value;

      if (!fechaInicio || !fechaFin) {
        return null;
      }

      const inicio = new Date(fechaInicio);
      const fin = new Date(fechaFin);

      if (fin <= inicio) {
        return { fechaFinInvalida: true };
      }

      return null;
    };
  }

  // Validador para capacidad mínima según tipo de evento
  capacidadSegunTipoEvento(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const capacidad = control.value;
      const tipoEvento = control.parent?.get('tipo_evento')?.value;

      if (!capacidad || !tipoEvento) {
        return null;
      }

      const capacidadesMinimas = {
        'conferencia': 50,
        'taller': 10,
        'networking': 20,
        'otro': 1
      };

      const minima = capacidadesMinimas[tipoEvento as keyof typeof capacidadesMinimas];
      
      if (capacidad < minima) {
        return { capacidadInsuficiente: { minima, actual: capacidad } };
      }

      return null;
    };
  }

  // Validador para precio según tipo de evento
  precioSegunTipoEvento(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const precio = control.value;
      const tipoEvento = control.parent?.get('tipo_evento')?.value;

      if (!precio || !tipoEvento) {
        return null;
      }

      const preciosMaximos = {
        'conferencia': 1000,
        'taller': 500,
        'networking': 200,
        'otro': 100
      };

      const maximo = preciosMaximos[tipoEvento as keyof typeof preciosMaximos];
      
      if (precio > maximo) {
        return { precioExcesivo: { maximo, actual: precio } };
      }

      return null;
    };
  }

  // Validación completa de evento
  validarEventoCompleto(eventData: EventValidationDTO): ValidationResult {
    const errors: string[] = [];

    // Validar fechas
    if (eventData.fecha_fin <= eventData.fecha_inicio) {
      errors.push('La fecha de fin debe ser posterior a la fecha de inicio');
    }

    // Validar capacidad
    if (eventData.capacidad <= 0) {
      errors.push('La capacidad debe ser mayor a 0');
    }

    // Validar precio si existe
    if (eventData.precio !== undefined && eventData.precio < 0) {
      errors.push('El precio no puede ser negativo');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  // Validador para duración de ponencia
  validarDuracionPonencia(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const duracion = control.value;
      const fechaInicio = control.parent?.get('fecha_inicio')?.value;
      const fechaFin = control.parent?.get('fecha_fin')?.value;

      if (!duracion || !fechaInicio || !fechaFin) {
        return null;
      }

      const inicio = new Date(fechaInicio);
      const fin = new Date(fechaFin);
      const duracionCalculada = (fin.getTime() - inicio.getTime()) / (1000 * 60); // en minutos

      if (Math.abs(duracion - duracionCalculada) > 5) { // Tolerancia de 5 minutos
        return { duracionInconsistente: { calculada: duracionCalculada, ingresada: duracion } };
      }

      return null;
    };
  }

  // Validador para horario de sala
  validarHorarioSala(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const fechaInicio = control.value;
      const sala = control.parent?.get('sala')?.value;

      if (!fechaInicio || !sala) {
        return null;
      }

      const hora = new Date(fechaInicio).getHours();
      
      // Validar horario de operación (8:00 AM - 10:00 PM)
      if (hora < 8 || hora >= 22) {
        return { horarioInvalido: { hora, horarioPermitido: '8:00 AM - 10:00 PM' } };
      }

      return null;
    };
  }
}
