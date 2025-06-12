import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskItemComponent } from '../task-item/task-item';

@Component({
  selector: 'app-task-list',
  standalone: true,
  templateUrl: './task-list.html',
  imports: [CommonModule, TaskItemComponent]
})
export class TaskListComponent {
  @Input() tasks: { name: string; status: 'pendiente' | 'terminada' | 'entregada' }[] = [];

  @Output() removeTask = new EventEmitter<number>();
  @Output() updateTask = new EventEmitter<{ index: number; status: 'terminada' | 'entregada' }>();

  onRemove(index: number) {
    this.removeTask.emit(index);
  }

  onUpdate(index: number, newStatus: 'terminada' | 'entregada') {
    this.updateTask.emit({ index, status: newStatus });
  }
}