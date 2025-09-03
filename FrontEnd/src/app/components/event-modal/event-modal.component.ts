import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { Event, CreateEventRequest, UpdateEventRequest } from '../../models/event.model';
import { ValidationService } from '../../services/validation.service';

export interface EventModalData {
  event?: Event;
  mode: 'create' | 'edit';
}

@Component({
  selector: 'app-event-modal',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatCardModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatSelectModule,
    MatSlideToggleModule,
    MatTooltipModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './event-modal.component.html',
  styleUrls: ['./event-modal.component.css']
})
export class EventModalComponent implements OnInit {
  eventForm: FormGroup;
  loading = false;
  isEditMode = false;

  constructor(
    private formBuilder: FormBuilder,
    private dialogRef: MatDialogRef<EventModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: EventModalData,
    private validationService: ValidationService
  ) {
    this.isEditMode = data.mode === 'edit';
    this.eventForm = this.formBuilder.group({
      nombre: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(255)]],
      descripcion: ['', [Validators.minLength(10)]],
      fecha_inicio: ['', Validators.required],
      fecha_fin: ['', [Validators.required, this.validationService.fechaFinPosteriorInicio()]]
    });
  }

  ngOnInit(): void {
    if (this.isEditMode && this.data.event) {
      // Formatear fechas para el input datetime-local
      const fechaInicio = new Date(this.data.event.fecha_inicio);
      const fechaFin = new Date(this.data.event.fecha_fin);
      
      // Ajustar para el formato datetime-local (YYYY-MM-DDTHH:mm)
      const fechaInicioFormatted = new Date(fechaInicio.getTime() - fechaInicio.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
      const fechaFinFormatted = new Date(fechaFin.getTime() - fechaFin.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
      
      this.eventForm.patchValue({
        nombre: this.data.event.nombre,
        descripcion: this.data.event.descripcion || '',
        fecha_inicio: fechaInicioFormatted,
        fecha_fin: fechaFinFormatted
      });
    }
  }

  onSubmit(): void {
    if (this.eventForm.valid) {
      this.loading = true;
      const formValue = this.eventForm.value;
      
      if (this.isEditMode) {
        const updateData: UpdateEventRequest = {
          nombre: formValue.nombre,
          descripcion: formValue.descripcion || undefined,
          fecha_inicio: formValue.fecha_inicio,
          fecha_fin: formValue.fecha_fin
        };
        this.dialogRef.close({ action: 'update', data: updateData });
      } else {
        const createData: CreateEventRequest = {
          nombre: formValue.nombre,
          descripcion: formValue.descripcion || undefined,
          fecha_inicio: formValue.fecha_inicio,
          fecha_fin: formValue.fecha_fin
        };
        this.dialogRef.close({ action: 'create', data: createData });
      }
    } else {
      this.marcarCamposInvalidos();
    }
  }

  onCancel(): void {
    this.dialogRef.close({ action: 'cancel' });
  }

  marcarCamposInvalidos(): void {
    Object.keys(this.eventForm.controls).forEach(key => {
      const control = this.eventForm.get(key);
      if (control?.invalid) {
        control.markAsTouched();
      }
    });
  }

  getErrorMessage(controlName: string): string {
    const control = this.eventForm.get(controlName);
    if (control?.hasError('required')) {
      return 'Este campo es requerido';
    }
    if (control?.hasError('minlength')) {
      return `Mínimo ${control.getError('minlength').requiredLength} caracteres`;
    }
    if (control?.hasError('maxlength')) {
      return `Máximo ${control.getError('maxlength').requiredLength} caracteres`;
    }
    if (control?.hasError('fechaFinInvalida')) {
      return 'La fecha de fin debe ser posterior a la fecha de inicio';
    }
    return '';
  }

  getTitle(): string {
    return this.isEditMode ? 'Editar Evento' : 'Crear Nuevo Evento';
  }

  getSubmitButtonText(): string {
    return this.isEditMode ? 'Actualizar' : 'Crear';
  }
}
