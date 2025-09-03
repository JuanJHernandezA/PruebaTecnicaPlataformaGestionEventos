import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';

import { Event, CreateEventRequest, UpdateEventRequest } from '../../models/event.model';
import { EventService } from '../../services/event.service';
import { EventModalComponent, EventModalData } from '../event-modal/event-modal.component';

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatChipsModule,
    MatDividerModule,
    MatProgressSpinnerModule,
    MatTooltipModule,
    MatDialogModule,
    MatPaginatorModule
  ],
  templateUrl: './events.component.html',
  styleUrls: ['./events.component.css']
})
export class EventsComponent implements OnInit {
  events: Event[] = [];
  loading = false;
  loadingMessage = '';
  
  // Paginación
  pageSize = 6;
  pageSizeOptions = [6, 12, 24];
  currentPage = 0;
  totalEvents = 0;

  constructor(
    private eventService: EventService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadEvents();
  }

  loadEvents(): void {
    this.loading = true;
    this.eventService.getEvents().subscribe({
      next: (events) => {
        this.events = events;
        this.totalEvents = events.length;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error cargando eventos:', error);
        this.snackBar.open('Error cargando eventos: ' + error.message, 'Cerrar', {
          duration: 5000,
          panelClass: ['error-snackbar']
        });
        this.loading = false;
      }
    });
  }

  openCreateEventModal(): void {
    const dialogRef = this.dialog.open(EventModalComponent, {
      data: { mode: 'create' },
      width: '600px',
      disableClose: true
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result?.action === 'create') {
        this.createEvent(result.data);
      }
    });
  }

  openEditEventModal(event: Event): void {
    const dialogRef = this.dialog.open(EventModalComponent, {
      data: { mode: 'edit', event },
      width: '600px',
      disableClose: true
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result?.action === 'update') {
        this.updateEvent(event.id!, result.data);
      }
    });
  }

  createEvent(eventData: CreateEventRequest): void {
    this.loading = true;
    this.loadingMessage = 'Creando evento...';
    this.eventService.createEvent(eventData).subscribe({
      next: (newEvent) => {
        this.events.unshift(newEvent);
        this.totalEvents = this.events.length;
        this.loading = false;
        this.loadingMessage = '';
        this.snackBar.open('¡Evento creado exitosamente!', 'Cerrar', {
          duration: 3000,
          panelClass: ['success-snackbar']
        });
      },
      error: (error) => {
        console.error('Error creando evento:', error);
        this.loading = false;
        this.loadingMessage = '';
        this.snackBar.open('Error creando evento: ' + error.message, 'Cerrar', {
          duration: 5000,
          panelClass: ['error-snackbar']
        });
      }
    });
  }

  updateEvent(id: number, eventData: UpdateEventRequest): void {
    this.loading = true;
    this.loadingMessage = 'Actualizando evento...';
    this.eventService.updateEvent(id, eventData).subscribe({
      next: (updatedEvent) => {
        const index = this.events.findIndex(e => e.id === id);
        if (index !== -1) {
          this.events[index] = updatedEvent;
        }
        this.loading = false;
        this.loadingMessage = '';
        this.snackBar.open('¡Evento actualizado exitosamente!', 'Cerrar', {
          duration: 3000,
          panelClass: ['success-snackbar']
        });
      },
      error: (error) => {
        console.error('Error actualizando evento:', error);
        this.loading = false;
        this.loadingMessage = '';
        this.snackBar.open('Error actualizando evento: ' + error.message, 'Cerrar', {
          duration: 5000,
          panelClass: ['error-snackbar']
        });
      }
    });
  }

  deleteEvent(id: number): void {
    if (confirm('¿Estás seguro de que quieres eliminar este evento?')) {
      this.eventService.deleteEvent(id).subscribe({
        next: () => {
          this.events = this.events.filter(event => event.id !== id);
          this.totalEvents = this.events.length;
          this.snackBar.open('¡Evento eliminado exitosamente!', 'Cerrar', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });
        },
        error: (error) => {
          console.error('Error eliminando evento:', error);
          this.snackBar.open('Error eliminando evento: ' + error.message, 'Cerrar', {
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

  getEventsPaginados(): Event[] {
    const startIndex = this.currentPage * this.pageSize;
    return this.events.slice(startIndex, startIndex + this.pageSize);
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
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

  isEventFuture(fechaInicio: Date): boolean {
    return new Date(fechaInicio) >= new Date();
  }

  viewPonencias(event: Event): void {
    this.router.navigate(['/event', event.id]);
  }
}
