// app.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GoalFormComponent } from './goal-form/goal-form';
import { GoalListComponent } from './goal-list/goal-list';

export interface Goal {
  id: number;
  title: string;
  description: string;
  category: string;
  status: 'planificando' | 'en-progreso' | 'lograda';
  createdAt: Date;
  targetDate?: Date;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, GoalFormComponent, GoalListComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  goals: Goal[] = [];
  private nextId = 1;

  get stats() {
    return {
      planificando: this.goals.filter(g => g.status === 'planificando').length,
      enProgreso: this.goals.filter(g => g.status === 'en-progreso').length,
      logradas: this.goals.filter(g => g.status === 'lograda').length
    };
  }

  addGoal(goalData: Omit<Goal, 'id' | 'createdAt'>) {
    const newGoal: Goal = {
      ...goalData,
      id: this.nextId++,
      createdAt: new Date()
    };
    this.goals.push(newGoal);
  }

  removeGoal(id: number) {
    this.goals = this.goals.filter(goal => goal.id !== id);
  }

  updateGoal(index: number, status: Goal['status']) {
    if (this.goals[index]) {
      this.goals[index].status = status;
    }
  }
}