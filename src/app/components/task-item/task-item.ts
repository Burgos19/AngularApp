import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-item',
  standalone: true,
  templateUrl: './task-item.html',
  imports: [CommonModule]
})
export class TaskItemComponent {
  @Input() task!: { name: string; status: 'pendiente' | 'terminada' | 'entregada' };

  @Output() remove = new EventEmitter<void>();
  @Output() update = new EventEmitter<'terminada' | 'entregada'>();

  markAsDone() {
    this.update.emit('terminada');
  }

  markAsDelivered() {
    this.update.emit('entregada');
  }

  removeTask() {
    this.remove.emit();
  }
}