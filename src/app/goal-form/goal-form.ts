// goal-form/goal-form.component.ts
import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Goal } from '../app';

@Component({
  selector: 'app-goal-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './goal-form.html',
  styleUrls: ['./goal-form.css']
})
export class GoalFormComponent {
  @Output() goalCreated = new EventEmitter<Omit<Goal, 'id' | 'createdAt'>>();

  goalForm: FormGroup;
  categories = [
    'Personal',
    'Profesional',
    'Salud',
    'Educación',
    'Financiero',
    'Relaciones',
    'Viajes',
    'Hobbies'
  ];

  constructor(private fb: FormBuilder) {
    this.goalForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      category: ['Personal', Validators.required],
      status: ['planificando', Validators.required],
      targetDate: ['']
    });
  }

  onSubmit() {
    if (this.goalForm.valid) {
      const formValue = this.goalForm.value;
      const goalData = {
        ...formValue,
        targetDate: formValue.targetDate ? new Date(formValue.targetDate) : undefined
      };
      
      this.goalCreated.emit(goalData);
      this.goalForm.reset({
        title: '',
        description: '',
        category: 'Personal',
        status: 'planificando',
        targetDate: ''
      });
    }
  }

  getFieldError(fieldName: string): string {
    const field = this.goalForm.get(fieldName);
    if (field?.errors && field.touched) {
      if (field.errors['required']) {
        return `${fieldName} es requerido`;
      }
      if (field.errors['minlength']) {
        return `${fieldName} debe tener al menos ${field.errors['minlength'].requiredLength} caracteres`;
      }
    }
    return '';
  }
}