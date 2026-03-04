import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, delay, of, throwError } from 'rxjs';
import { Board, TaskList, Task, CreateTaskDto, CreateListDto, UpdateTaskDto, UpdateListDto } from '../models';

interface AppState {
  boards: Board[];
  lists: TaskList[];
  tasks: Task[];
  loading: boolean;
  error: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class StateManagementService {
  private readonly initialState: AppState = {
    boards: [],
    lists: [],
    tasks: [],
    loading: false,
    error: null
  };

  private state = new BehaviorSubject<AppState>(this.initialState);
  public state$ = this.state.asObservable();

  constructor() {
    this.initializeDemoData();
  }

  // Getters
  get currentState(): AppState {
    return this.state.value;
  }

  getBoards(): Observable<Board[]> {
    return new BehaviorSubject(this.currentState.boards).asObservable();
  }

  getListsByBoardId(boardId: string): Observable<TaskList[]> {
    const lists = this.currentState.lists
      .filter(list => list.boardId === boardId)
      .sort((a, b) => a.order - b.order);
    return new BehaviorSubject(lists).asObservable();
  }

  getTasksByListId(listId: string): Observable<Task[]> {
    const tasks = this.currentState.tasks
      .filter(task => task.listId === listId)
      .sort((a, b) => a.order - b.order);
    return new BehaviorSubject(tasks).asObservable();
  }

  // Board operations
  createBoard(title: string, description: string = ''): Observable<Board> {
    const newBoard: Board = {
      id: this.generateId(),
      title,
      description,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    // Optimistic update
    this.updateState({
      boards: [...this.currentState.boards, newBoard]
    });

    // Simulate API call
    return of(newBoard).pipe(delay(500));
  }

  // List operations
  createList(dto: CreateListDto): Observable<TaskList> {
    const newList: TaskList = {
      id: this.generateId(),
      title: dto.title,
      boardId: dto.boardId,
      order: this.currentState.lists.filter(l => l.boardId === dto.boardId).length,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    // Optimistic update
    this.updateState({
      lists: [...this.currentState.lists, newList]
    });

    // Simulate API call
    return of(newList).pipe(delay(300));
  }

  updateList(dto: UpdateListDto): Observable<TaskList> {
    const lists = this.currentState.lists.map(list =>
      list.id === dto.id
        ? { ...list, ...dto, updatedAt: new Date() }
        : list
    );

    // Optimistic update
    this.updateState({ lists });

    const updatedList = lists.find(l => l.id === dto.id)!;
    return of(updatedList).pipe(delay(300));
  }

  deleteList(listId: string): Observable<void> {
    // Optimistic update
    this.updateState({
      lists: this.currentState.lists.filter(l => l.id !== listId),
      tasks: this.currentState.tasks.filter(t => t.listId !== listId)
    });

    // Simulate API call
    return of(void 0).pipe(delay(300));
  }

  // Task operations
  createTask(dto: CreateTaskDto): Observable<Task> {
    const newTask: Task = {
      id: this.generateId(),
      title: dto.title,
      description: dto.description || '',
      listId: dto.listId,
      order: this.currentState.tasks.filter(t => t.listId === dto.listId).length,
      priority: dto.priority || 'medium',
      dueDate: dto.dueDate,
      createdAt: new Date(),
      updatedAt: new Date(),
      tags: dto.tags || []
    };

    // Optimistic update
    this.updateState({
      tasks: [...this.currentState.tasks, newTask]
    });

    // Simulate API call
    return of(newTask).pipe(delay(300));
  }

  updateTask(dto: UpdateTaskDto): Observable<Task> {
    const tasks = this.currentState.tasks.map(task =>
      task.id === dto.id
        ? { ...task, ...dto, updatedAt: new Date() }
        : task
    );

    // Optimistic update
    this.updateState({ tasks });

    const updatedTask = tasks.find(t => t.id === dto.id)!;
    return of(updatedTask).pipe(delay(300));
  }

  deleteTask(taskId: string): Observable<void> {
    // Optimistic update
    this.updateState({
      tasks: this.currentState.tasks.filter(t => t.id !== taskId)
    });

    // Simulate API call
    return of(void 0).pipe(delay(300));
  }

  // Drag and drop operations with optimistic updates
  moveTask(taskId: string, targetListId: string, targetIndex: number): Observable<void> {
    const task = this.currentState.tasks.find(t => t.id === taskId);
    if (!task) return throwError(() => new Error('Task not found'));

    const oldListId = task.listId;
    let tasks = [...this.currentState.tasks];

    // Remove from old position
    tasks = tasks.filter(t => t.id !== taskId);

    // Update orders in old list
    tasks = tasks.map(t => {
      if (t.listId === oldListId && t.order > task.order) {
        return { ...t, order: t.order - 1 };
      }
      return t;
    });

    // Insert at new position
    const tasksInTargetList = tasks
      .filter(t => t.listId === targetListId)
      .sort((a, b) => a.order - b.order);

    // Update orders in target list
    tasks = tasks.map(t => {
      if (t.listId === targetListId && t.order >= targetIndex) {
        return { ...t, order: t.order + 1 };
      }
      return t;
    });

    // Add moved task
    const movedTask = {
      ...task,
      listId: targetListId,
      order: targetIndex,
      updatedAt: new Date()
    };
    tasks.push(movedTask);

    // Optimistic update
    this.updateState({ tasks });

    // Simulate API call
    return of(void 0).pipe(delay(300));
  }

  moveList(listId: string, targetIndex: number): Observable<void> {
    const list = this.currentState.lists.find(l => l.id === listId);
    if (!list) return throwError(() => new Error('List not found'));

    const oldIndex = list.order;
    let lists = [...this.currentState.lists];
    const boardLists = lists.filter(l => l.boardId === list.boardId);

    // Remove from old position
    lists = lists.map(l => {
      if (l.boardId === list.boardId && l.order > oldIndex) {
        return { ...l, order: l.order - 1 };
      }
      return l;
    });

    // Insert at new position
    lists = lists.map(l => {
      if (l.boardId === list.boardId && l.order >= targetIndex && l.id !== listId) {
        return { ...l, order: l.order + 1 };
      }
      return l;
    });

    // Update moved list
    lists = lists.map(l => {
      if (l.id === listId) {
        return { ...l, order: targetIndex, updatedAt: new Date() };
      }
      return l;
    });

    // Optimistic update
    this.updateState({ lists });

    // Simulate API call
    return of(void 0).pipe(delay(300));
  }

  // Helper methods
  private updateState(partial: Partial<AppState>): void {
    this.state.next({
      ...this.currentState,
      ...partial
    });
  }

  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  private initializeDemoData(): void {
    const board: Board = {
      id: 'board-1',
      title: 'My Task Board',
      description: 'A sample task management board',
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const lists: TaskList[] = [
      {
        id: 'list-1',
        title: 'To Do',
        boardId: 'board-1',
        order: 0,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 'list-2',
        title: 'In Progress',
        boardId: 'board-1',
        order: 1,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 'list-3',
        title: 'Done',
        boardId: 'board-1',
        order: 2,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    const tasks: Task[] = [
      {
        id: 'task-1',
        title: 'Design UI mockups',
        description: 'Create wireframes and mockups for the new feature',
        listId: 'list-1',
        order: 0,
        priority: 'high',
        createdAt: new Date(),
        updatedAt: new Date(),
        tags: ['design', 'ui']
      },
      {
        id: 'task-2',
        title: 'Implement authentication',
        description: 'Add user login and registration functionality',
        listId: 'list-2',
        order: 0,
        priority: 'high',
        createdAt: new Date(),
        updatedAt: new Date(),
        tags: ['backend', 'security']
      },
      {
        id: 'task-3',
        title: 'Write unit tests',
        description: 'Add test coverage for new components',
        listId: 'list-1',
        order: 1,
        priority: 'medium',
        createdAt: new Date(),
        updatedAt: new Date(),
        tags: ['testing']
      },
      {
        id: 'task-4',
        title: 'Setup CI/CD pipeline',
        description: 'Configure automated deployment',
        listId: 'list-3',
        order: 0,
        priority: 'low',
        createdAt: new Date(),
        updatedAt: new Date(),
        tags: ['devops']
      }
    ];

    this.updateState({ boards: [board], lists, tasks });
  }
}
