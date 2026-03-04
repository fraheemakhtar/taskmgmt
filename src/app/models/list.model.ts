export interface TaskList {
  id: string;
  title: string;
  boardId: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateListDto {
  title: string;
  boardId: string;
}

export interface UpdateListDto {
  id: string;
  title?: string;
  order?: number;
}
