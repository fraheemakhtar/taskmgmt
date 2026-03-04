import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CdkDragDrop, DragDropModule } from '@angular/cdk/drag-drop';
import { StateManagementService } from '../../services/state-management.service';
import { TaskList, Task } from '../../models';
import { Observable } from 'rxjs';
import { TaskCardComponent } from '../task-card/task-card.component';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule, DragDropModule, TaskCardComponent],
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.scss']
})
export class TaskListComponent implements OnInit {
  @Input() list!: TaskList;
  @Input() connectedLists: string[] = [];
  @Output() deleteList = new EventEmitter<string>();

  tasks$!: Observable<Task[]>;
  tasks: Task[] = [];
  showAddCard = false;
  newTaskTitle = '';
  newTaskDescription = '';
  showMenu = false;

  constructor(private stateService: StateManagementService) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.tasks$ = this.stateService.getTasksByListId(this.list.id);
    this.tasks$.subscribe(tasks => {
      this.tasks = tasks;
    });
  }

  onTaskDrop(event: CdkDragDrop<Task[]>): void {
    const taskId = event.item.data;
    const targetIndex = event.currentIndex;
    
    this.stateService.moveTask(taskId, this.list.id, targetIndex).subscribe();
  }

  addTask(): void {
    if (this.newTaskTitle.trim()) {
      this.stateService.createTask({
        title: this.newTaskTitle,
        description: this.newTaskDescription,
        listId: this.list.id
      }).subscribe(() => {
        this.newTaskTitle = '';
        this.newTaskDescription = '';
        this.showAddCard = false;
      });
    }
  }

  cancelAddTask(): void {
    this.newTaskTitle = '';
    this.newTaskDescription = '';
    this.showAddCard = false;
  }

  onDeleteTask(taskId: string): void {
    this.stateService.deleteTask(taskId).subscribe();
  }

  onDeleteList(): void {
    this.deleteList.emit(this.list.id);
  }

  toggleMenu(): void {
    this.showMenu = !this.showMenu;
  }
}
