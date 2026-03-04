import { Component, Input, Output, EventEmitter, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Task } from '../../models';
import { StateManagementService } from '../../services/state-management.service';

@Component({
  selector: 'app-task-card',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-card.component.html',
  styleUrls: ['./task-card.component.scss']
})
export class TaskCardComponent {
  @Input() task!: Task;
  @Output() deleteTask = new EventEmitter<string>();
  @ViewChild('editTitle') editTitleInput!: ElementRef;

  isEditing = false;
  editedTitle = '';
  editedDescription = '';
  showMenu = false;
  showDetails = false;

  constructor(private stateService: StateManagementService) {}

  getPriorityClass(): string {
    return `priority-${this.task.priority}`;
  }

  startEdit(): void {
    this.editedTitle = this.task.title;
    this.editedDescription = this.task.description;
    this.isEditing = true;
    this.showMenu = false;
    
    setTimeout(() => {
      this.editTitleInput?.nativeElement.focus();
    });
  }

  saveEdit(): void {
    if (this.editedTitle.trim()) {
      this.stateService.updateTask({
        id: this.task.id,
        title: this.editedTitle,
        description: this.editedDescription
      }).subscribe(() => {
        this.isEditing = false;
      });
    }
  }

  cancelEdit(): void {
    this.isEditing = false;
    this.editedTitle = '';
    this.editedDescription = '';
  }

  toggleMenu(event: Event): void {
    event.stopPropagation();
    this.showMenu = !this.showMenu;
  }

  onDelete(event: Event): void {
    event.stopPropagation();
    if (confirm('Are you sure you want to delete this task?')) {
      this.deleteTask.emit(this.task.id);
    }
    this.showMenu = false;
  }

  changePriority(priority: 'low' | 'medium' | 'high', event: Event): void {
    event.stopPropagation();
    this.stateService.updateTask({
      id: this.task.id,
      priority
    }).subscribe();
    this.showMenu = false;
  }

  toggleDetails(): void {
    if (!this.isEditing) {
      this.showDetails = !this.showDetails;
    }
  }

  formatDate(date: Date | undefined): string {
    if (!date) return '';
    return new Date(date).toLocaleDateString();
  }
}
