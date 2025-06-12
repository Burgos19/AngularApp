import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './task-form.html'
})
export class TaskFormComponent {
  newTask = '';
  @Output() taskCreated = new EventEmitter<string>();

  addTask() {
    if (this.newTask.trim()) {
      this.taskCreated.emit(this.newTask);
      this.newTask = '';
    }
  }
}
