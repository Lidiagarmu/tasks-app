export interface Task {
  id: number;
  title: string;
  completed: boolean;
  dueDate?: string; // formato ISO string '2025-10-02T14:30:00Z'
}

