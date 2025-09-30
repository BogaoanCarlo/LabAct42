import { Component, OnInit } from '@angular/core';
import { Task } from './item';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {
  newTask: string = '';
  tasks: Task[] = [];
  nextId: number = 1;

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    const data = localStorage.getItem('tasks');
    if (data) {
      this.tasks = JSON.parse(data);

      this.nextId = this.tasks.length
        ? Math.max(...this.tasks.map((t) => t.id)) + 1
        : 1;
    }
  }

  saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }

  addTask() {
    if (this.newTask.trim()) {
      this.tasks.push({
        id: this.nextId++,
        description: this.newTask.trim(),
        completed: false,
        editing: false,
      });
      this.newTask = '';
      this.saveTasks();
    }
  }

  deleteTask(id: number) {
    let isCon: boolean = confirm('Delete task?');
    if (isCon) {
      this.tasks = this.tasks.filter((task) => task.id !== id);
      this.saveTasks();
    }
  }

  toggleComplete(task: Task) {
    task.completed = !task.completed;
    this.saveTasks();
  }

  editTask(task: Task) {
    task.editing = true;
  }

  updateTask(task: Task, newDesc: string) {
    if (newDesc.trim()) {
      task.description = newDesc.trim();
    }
    task.editing = false;
    this.saveTasks();
  }
}
