// goal-list/goal-list.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Goal } from '../app';

@Component({
  selector: 'app-goal-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './goal-list.html',
  styleUrls: ['./goal-list.css']
})
export class GoalListComponent {
  @Input() goals: Goal[] = [];
  @Output() removeGoal = new EventEmitter<number>();
  @Output() updateGoal = new EventEmitter<{index: number, status: Goal['status']}>();

  getStatusIcon(status: Goal['status']): string {
    switch (status) {
      case 'planificando': return '🤔';
      case 'en-progreso': return '🚀';
      case 'lograda': return '✅';
      default: return '📝';
    }
  }

  getStatusText(status: Goal['status']): string {
    switch (status) {
      case 'planificando': return 'Planificando';
      case 'en-progreso': return 'En Progreso';
      case 'lograda': return 'Lograda';
      default: return 'Sin estado';
    }
  }

  getStatusClass(status: Goal['status']): string {
    switch (status) {
      case 'planificando': return 'status-planning';
      case 'en-progreso': return 'status-progress';
      case 'lograda': return 'status-completed';
      default: return '';
    }
  }

  getCategoryIcon(category: string): string {
    switch (category) {
      case 'Personal': return '👤';
      case 'Profesional': return '💼';
      case 'Salud': return '🏥';
      case 'Educación': return '📚';
      case 'Financiero': return '💰';
      case 'Relaciones': return '❤️';
      case 'Viajes': return '✈️';
      case 'Hobbies': return '🎨';
      default: return '📝';
    }
  }

  onRemoveGoal(id: number) {
    if (confirm('¿Estás seguro de que quieres eliminar esta meta?')) {
      this.removeGoal.emit(id);
    }
  }

  onStatusChange(index: number, event: Event) {
    const target = event.target as HTMLSelectElement;
    const newStatus = target.value as Goal['status'];
    this.updateGoal.emit({ index, status: newStatus });
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  isOverdue(targetDate?: Date): boolean {
    if (!targetDate) return false;
    return new Date(targetDate) < new Date() && this.goals.find(g => g.targetDate === targetDate)?.status !== 'lograda';
  }
}