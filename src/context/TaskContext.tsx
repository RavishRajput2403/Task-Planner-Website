import React, { createContext, useState, useMemo, useContext } from 'react';
import { differenceInDays } from 'date-fns';
import type { Task, FilterState, TaskContextType } from '../types';

const initialTasks: Task[] = [
      { id: '1', name: 'Deploy new feature', start: new Date(2025, 7, 12), end: new Date(2025, 7, 15), category: 'In Progress' },
      { id: '2', name: 'Design landing page', start: new Date(2025, 7, 18), end: new Date(2025, 7, 19), category: 'To Do' },
      { id: '3', name: 'Review Q3 performance', start: new Date(2025, 7, 14), end: new Date(2025, 7, 15), category: 'Review' },
];

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
      const [tasks, setTasks] = useState<Task[]>(initialTasks);
      const [filters, setFilters] = useState<FilterState>({
            searchQuery: '',
            categories: [],
            duration: 'any',
      });

      const addTask = (task: Omit<Task, 'id'>) => {
            const newTask = { ...task, id: crypto.randomUUID() };
            setTasks(prev => [...prev, newTask]);
      };

      const updateTask = (updatedTask: Task) => {
            setTasks(prev => prev.map(task => (task.id === updatedTask.id ? updatedTask : task)));
      };

      const filteredTasks = useMemo(() => {
            return tasks
                  .filter(task => task.name.toLowerCase().includes(filters.searchQuery.toLowerCase()))
                  .filter(task => {
                        if (filters.categories.length === 0) return true;
                        return filters.categories.includes(task.category);
                  })
                  .filter(task => {
                        if (filters.duration === 'any') return true;
                        const durationDays = differenceInDays(task.end, task.start) + 1;
                        if (filters.duration === '1-week') return durationDays <= 7;
                        if (filters.duration === '2-weeks') return durationDays <= 14;
                        if (filters.duration === '3-weeks') return durationDays <= 21;
                        return true;
                  });
      }, [tasks, filters]);

      return (
            <TaskContext.Provider value={{ tasks, addTask, updateTask, filters, setFilters, filteredTasks }}>
                  {children}
            </TaskContext.Provider>
      );
};

export const useTasks = () => {
      const context = useContext(TaskContext);
      if (!context) {
            throw new Error('useTasks must be used within a TaskProvider');
      }
      return context;
};