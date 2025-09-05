import { Component, Output, EventEmitter, inject, Input } from '@angular/core';
import { type NewTask } from '../../models/task.model';
import { NgForm } from '@angular/forms';
import { TasksService } from '../../services/tasks.service';

@Component({
  selector: 'app-add-task',
  templateUrl: './add-task.component.html',
  styleUrl: './add-task.component.css',
})
export class AddTaskComponent {
  @Output() close = new EventEmitter<void>();
  @Input({ required: true }) id!: string;

  private taskService = inject(TasksService);

  taskData = {
    title: '',
    summary: '',
    dueDate: '',
  };

  onCancel() {
    console.log('Cancel button clicked!');
    this.close.emit();
  }

  handleSubmitTask(form: NgForm) {
    if (form.invalid) return;

    const newTask: NewTask = {
      title: this.taskData.title,
      summary: this.taskData.summary,
      dueDate: this.taskData.dueDate,
    };

    this.taskService.addTask(newTask, this.id);
    form.reset();
    this.close.emit();
  }
}
