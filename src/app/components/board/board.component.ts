import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CdkDragDrop, DragDropModule } from '@angular/cdk/drag-drop';
import { StateManagementService } from '../../services/state-management.service';
import { TaskList, Board } from '../../models';
import { Observable } from 'rxjs';
import { TaskListComponent } from '../task-list/task-list.component';

@Component({
  selector: 'app-board',
  standalone: true,
  imports: [CommonModule, FormsModule, DragDropModule, TaskListComponent],
  templateUrl: './board.component.html',
  styleUrls: ['./board.component.scss']
})
export class BoardComponent implements OnInit {
  board!: Board;
  lists$!: Observable<TaskList[]>;
  lists: TaskList[] = [];
  newListTitle = '';
  showAddList = false;

  constructor(private stateService: StateManagementService) {}

  ngOnInit(): void {
    // Get the first board (in a real app, this would come from routing)
    this.stateService.getBoards().subscribe(boards => {
      if (boards.length > 0) {
        this.board = boards[0];
        this.loadLists();
      }
    });
  }

  loadLists(): void {
    this.lists$ = this.stateService.getListsByBoardId(this.board.id);
    this.lists$.subscribe(lists => {
      this.lists = lists;
    });
  }

  onListDrop(event: CdkDragDrop<TaskList[]>): void {
    if (event.previousIndex !== event.currentIndex) {
      const listId = this.lists[event.previousIndex].id;
      this.stateService.moveList(listId, event.currentIndex).subscribe();
    }
  }

  addList(): void {
    if (this.newListTitle.trim()) {
      this.stateService.createList({
        title: this.newListTitle,
        boardId: this.board.id
      }).subscribe(() => {
        this.newListTitle = '';
        this.showAddList = false;
      });
    }
  }

  cancelAddList(): void {
    this.newListTitle = '';
    this.showAddList = false;
  }

  deleteList(listId: string): void {
    if (confirm('Are you sure you want to delete this list and all its tasks?')) {
      this.stateService.deleteList(listId).subscribe();
    }
  }

  getListIds(): string[] {
    return this.lists.map(list => list.id);
  }
}
