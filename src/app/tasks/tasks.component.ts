import { Component, Input, Output, EventEmitter } from '@angular/core';
import { TasksService } from '../services/tasks.service';

@Component({
  selector: 'app-tasks',
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css',
})
export class TasksComponent {
  @Input({ required: true }) userId!: string;
  @Input({ required: true }) name!: string;
  @Output() addTask = new EventEmitter<string>();
  isAddTask = false;

  constructor(private tasksService: TasksService) {}

  get selectedUserTasks() {
    return this.tasksService.getUserTasksById(this.userId);
  }

  onAddTask() {
    this.isAddTask = true;
    this.addTask.emit(this.userId);
  }

  onCancelAddTask() {
    this.isAddTask = false;
  }
}
