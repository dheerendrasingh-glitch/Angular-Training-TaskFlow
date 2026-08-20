import { Component, input, signal, inject, effect } from '@angular/core';
import { TaskService } from '../../services/task-service'
import { DatePipe, TitleCasePipe } from '@angular/common';
import { Task } from '../../models/task'
import { PriorityLabelPipe } from '../../pipes/priority-label-pipe';

@Component({
  selector: 'app-task-detail',
  imports: [DatePipe, TitleCasePipe, PriorityLabelPipe],
  templateUrl: './task-detail.html',
  styleUrl: './task-detail.css',
})
export class TaskDetail {

  id = input<string>();

  task = signal<Task | null>(null);
  loading = signal(false);
  error = signal('');

  private taskService = inject(TaskService);

  constructor() {
    effect(() => {
      const taskId = this.id();

      if (taskId) {
        this.loadTask(Number(taskId));
      }
    });
  }

  loadTask(id: number): void {
    this.loading.set(true);

    this.taskService.getTask(id).subscribe({
      next: task => {
        this.task.set(task);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Failed to load task.');
        this.loading.set(false);
      }
    });
  }
}
