import { Component } from '@angular/core';
import { TaskFormComponent } from './components/task-form/task-form';
import { TaskListComponent } from './components/task-list/task-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TaskFormComponent, TaskListComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  tasks: { name: string; status: 'pendiente' | 'terminada' | 'entregada' }[] = [];

  addTask(taskName: string) {
    this.tasks.push({ name: taskName, status: 'pendiente' });
  }

  removeTask(index: number) {
    this.tasks.splice(index, 1);
  }

  updateTask(index: number, status: 'terminada' | 'entregada') {
    this.tasks[index].status = status;
  }
}