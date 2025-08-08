export type TaskCategory = 'To Do' | 'In Progress' | 'Review' | 'Completed';

export interface Task {
      id: string;
      name: string;
      start: Date;
      end: Date;
      category: TaskCategory;
}

export interface FilterState {
      searchQuery: string;
      categories: TaskCategory[];
      duration: 'any' | '1-week' | '2-weeks' | '3-weeks';
}

export interface TaskContextType {
      tasks: Task[];
      addTask: (task: Omit<Task, 'id'>) => void;
      updateTask: (updatedTask: Task) => void;
      filters: FilterState;
      setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
      filteredTasks: Task[];
}