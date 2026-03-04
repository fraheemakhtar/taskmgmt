export interface Task {
  id: string;
  title: string;
  description: string;
  listId: string;
  order: number;
  priority: 'low' | 'medium' | 'high';
  dueDate?: Date;
  createdAt: Date;
  updatedAt: Date;
  tags: string[];
}

export interface CreateTaskDto {
  title: string;
  description?: string;
  listId: string;
  priority?: 'low' | 'medium' | 'high';
  dueDate?: Date;
  tags?: string[];
}

export interface UpdateTaskDto {
  id: string;
  title?: string;
  description?: string;
  listId?: string;
  priority?: 'low' | 'medium' | 'high';
  dueDate?: Date;
  tags?: string[];
}
