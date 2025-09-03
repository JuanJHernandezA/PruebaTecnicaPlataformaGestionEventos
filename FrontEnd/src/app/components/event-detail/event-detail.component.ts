import { Component, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';


import { Event } from '../../models/event.model';
import { Ponencia, CreatePonenciaRequest } from '../../models/ponencia.model';
import { PonenciaService } from '../../services/ponencia.service';
import { EventService } from '../../services/event.service';
import { ValidationService } from '../../services/validation.service';

@Component({
  selector: 'app-event-detail',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatCardModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatSnackBarModule,
    MatChipsModule,
    MatDividerModule,
    MatProgressSpinnerModule,
    MatSelectModule,
    MatTooltipModule,
    MatDialogModule,
    MatPaginatorModule
  ],
  templateUrl: './event-detail.component.html',
  styleUrls: ['./event-detail.component.css']
})
export class EventDetailComponent implements OnInit {
  @Input() evento?: Event;
  
  ponencias: Ponencia[] = [];
  loading = false;
  showPonenciaForm = false;
  ponenciaForm: FormGroup;
  editingPonencia: Ponencia | null = null;
  
  // Paginación
  pageSize = 5;
  pageSizeOptions = [5, 10, 25];
  currentPage = 0;
  totalPonencias = 0;

  constructor(
    private ponenciaService: PonenciaService,
    private eventService: EventService,
    private formBuilder: FormBuilder,
    private snackBar: MatSnackBar,
    private validationService: ValidationService,
    private dialog: MatDialog,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.ponenciaForm = this.formBuilder.group({
      titulo: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(255)]],
      descripcion: ['', [Validators.required, Validators.minLength(10)]],
      ponente: ['', [Validators.required, Validators.minLength(2)]],
      fecha_inicio: ['', [Validators.required]],
      fecha_fin: ['', [Validators.required, this.validationService.fechaFinPosteriorInicioPonencia()]],
      duracion_minutos: ['', [Validators.required, Validators.min(15), Validators.max(480)]],
      sala: ['', [Validators.required, Validators.minLength(2)]],
      capacidad_maxima: ['', [Validators.required, Validators.min(1), Validators.max(1000)]]
    });
  }

  ngOnInit(): void {
    // Si el evento viene como Input (desde otro componente)
    if (this.evento?.id) {
      this.loadPonencias();
    } else {
      // Si viene desde la ruta, obtener el ID del parámetro
      const eventId = this.route.snapshot.paramMap.get('id');
      if (eventId) {
        this.loadEvent(parseInt(eventId));
      }
    }
  }

  loadEvent(id: number): void {
    this.loading = true;
    this.eventService.getEventById(id).subscribe({
      next: (event) => {
        this.evento = event;
        this.loadPonencias();
        this.loading = false;
      },
      error: (error) => {
        console.error('Error cargando evento:', error);
        this.snackBar.open('Error cargando evento: ' + error.message, 'Cerrar', {
          duration: 5000,
          panelClass: ['error-snackbar']
        });
        this.loading = false;
        this.router.navigate(['/events']);
      }
    });
  }

  loadPonencias(): void {
    if (!this.evento?.id) return;
    
    this.loading = true;
    this.ponenciaService.getPonenciasByEvento(this.evento.id).subscribe({
      next: (ponencias) => {
        this.ponencias = ponencias;
        this.totalPonencias = ponencias.length;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error cargando ponencias:', error);
        this.snackBar.open('Error cargando ponencias: ' + error.message, 'Cerrar', {
          duration: 5000,
          panelClass: ['error-snackbar']
        });
        this.loading = false;
      }
    });
  }

  togglePonenciaForm(): void {
    this.showPonenciaForm = !this.showPonenciaForm;
    if (!this.showPonenciaForm) {
      this.ponenciaForm.reset();
      this.editingPonencia = null;
    }
  }

  onSubmitPonencia(): void {
    if (this.ponenciaForm.valid && this.evento?.id) {
      const formValue = this.ponenciaForm.value;
      
      if (this.editingPonencia) {
        // Actualizar ponencia existente
        const updateData = {
          titulo: formValue.titulo,
          descripcion: formValue.descripcion,
          ponente: formValue.ponente,
          fecha_inicio: formValue.fecha_inicio,
          fecha_fin: formValue.fecha_fin,
          duracion_minutos: parseInt(formValue.duracion_minutos),
          sala: formValue.sala,
          capacidad_maxima: parseInt(formValue.capacidad_maxima)
        };

        this.ponenciaService.updatePonencia(this.editingPonencia.id!, updateData).subscribe({
          next: (updatedPonencia) => {
            const index = this.ponencias.findIndex(p => p.id === this.editingPonencia!.id);
            if (index !== -1) {
              this.ponencias[index] = updatedPonencia;
            }
            this.ponenciaForm.reset();
            this.showPonenciaForm = false;
            this.editingPonencia = null;
            this.snackBar.open('¡Ponencia actualizada exitosamente!', 'Cerrar', {
              duration: 3000,
              panelClass: ['success-snackbar']
            });
          },
          error: (error) => {
            console.error('Error actualizando ponencia:', error);
            this.snackBar.open('Error actualizando ponencia: ' + error.message, 'Cerrar', {
              duration: 5000,
              panelClass: ['error-snackbar']
            });
          }
        });
      } else {
        // Crear nueva ponencia
        const ponenciaData: CreatePonenciaRequest = {
          titulo: formValue.titulo,
          descripcion: formValue.descripcion,
          ponente: formValue.ponente,
          fecha_inicio: formValue.fecha_inicio,
          fecha_fin: formValue.fecha_fin,
          duracion_minutos: parseInt(formValue.duracion_minutos),
          sala: formValue.sala,
          capacidad_maxima: parseInt(formValue.capacidad_maxima),
          evento_id: this.evento.id
        };

        this.ponenciaService.createPonencia(ponenciaData).subscribe({
          next: (newPonencia) => {
            this.ponencias.unshift(newPonencia);
            this.totalPonencias = this.ponencias.length;
            this.ponenciaForm.reset();
            this.showPonenciaForm = false;
            this.snackBar.open('¡Ponencia creada exitosamente!', 'Cerrar', {
              duration: 3000,
              panelClass: ['success-snackbar']
            });
          },
          error: (error) => {
            console.error('Error creando ponencia:', error);
            this.snackBar.open('Error creando ponencia: ' + error.message, 'Cerrar', {
              duration: 5000,
              panelClass: ['error-snackbar']
            });
          }
        });
      }
    }
  }

  deletePonencia(id: number): void {
    if (confirm('¿Estás seguro de que quieres eliminar esta ponencia?')) {
      this.ponenciaService.deletePonencia(id).subscribe({
        next: () => {
          this.ponencias = this.ponencias.filter(p => p.id !== id);
          this.totalPonencias = this.ponencias.length;
          this.snackBar.open('¡Ponencia eliminada exitosamente!', 'Cerrar', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });
        },
        error: (error) => {
          console.error('Error eliminando ponencia:', error);
          this.snackBar.open('Error eliminando ponencia: ' + error.message, 'Cerrar', {
            duration: 5000,
            panelClass: ['error-snackbar']
          });
        }
      });
    }
  }

  onPageChange(event: PageEvent): void {
    this.currentPage = event.pageIndex;
    this.pageSize = event.pageSize;
  }

  getPonenciasPaginadas(): Ponencia[] {
    const startIndex = this.currentPage * this.pageSize;
    return this.ponencias.slice(startIndex, startIndex + this.pageSize);
  }

  formatTime(date: Date): string {
    return date.toLocaleTimeString('es-ES', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  }

  getDuracionPonencia(fechaInicio: Date, fechaFin: Date): string {
    const inicio = new Date(fechaInicio);
    const fin = new Date(fechaFin);
    const diffMs = fin.getTime() - inicio.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMins = Math.round((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    
    if (diffHours > 0) {
      return `${diffHours}h ${diffMins}min`;
    }
    return `${diffMins} min`;
  }

  getDuracionEvento(fechaInicio: Date, fechaFin: Date): string {
    const inicio = new Date(fechaInicio);
    const fin = new Date(fechaFin);
    const diffMs = fin.getTime() - inicio.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMins = Math.round((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    
    if (diffHours > 0) {
      return `${diffHours}h ${diffMins}min`;
    }
    return `${diffMins} min`;
  }

  getErrorMessage(controlName: string): string {
    const control = this.ponenciaForm.get(controlName);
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

  goBack(): void {
    this.router.navigate(['/events']);
  }

  editPonencia(ponencia: Ponencia): void {
    this.editingPonencia = ponencia;
    this.showPonenciaForm = true;
    
    // Formatear fechas para el input datetime-local
    const fechaInicio = new Date(ponencia.fecha_inicio);
    const fechaFin = new Date(ponencia.fecha_fin);
    
    // Ajustar para el formato datetime-local (YYYY-MM-DDTHH:mm)
    const fechaInicioFormatted = new Date(fechaInicio.getTime() - fechaInicio.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
    const fechaFinFormatted = new Date(fechaFin.getTime() - fechaFin.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
    
    this.ponenciaForm.patchValue({
      titulo: ponencia.titulo,
      descripcion: ponencia.descripcion,
      ponente: ponencia.ponente,
      fecha_inicio: fechaInicioFormatted,
      fecha_fin: fechaFinFormatted,
      duracion_minutos: ponencia.duracion_minutos,
      sala: ponencia.sala,
      capacidad_maxima: ponencia.capacidad_maxima
    });
  }
}
