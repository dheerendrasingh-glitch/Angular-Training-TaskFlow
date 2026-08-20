import { Component, computed, signal, inject, OnInit } from '@angular/core';
import { DatePipe, TitleCasePipe } from '@angular/common';
import { Task } from '../../models/task';
import { PriorityLabelPipe } from '../../pipes/priority-label-pipe';
import { TaskService } from '../../services/task-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-task-list',
  imports: [DatePipe, TitleCasePipe, PriorityLabelPipe, RouterLink],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList implements OnInit {

  private taskService = inject(TaskService);
  loading = signal(false);
  error = signal('');

  tasks = signal<Task[]>([]);

  

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.loading.set(true);
    this.error.set('');

    this.taskService.getTasks().subscribe({
      next: tasks => {
        this.tasks.set(tasks);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Failed to load tasks.');
        this.loading.set(false);
      }
    }); 
  }

  completedCount = computed(() => this.tasks().filter(task => task.completed).length) 

  toggleTask(taskId: number): void {
    this.tasks.update(tasks =>
      tasks.map(task =>
        task.id === taskId
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

}
