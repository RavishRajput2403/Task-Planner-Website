import React from 'react';
import type { Task } from '../types';
import styles from './TaskItem.module.css';

interface TaskItemProps {
      task: Task;
}

export const TaskItem: React.FC<TaskItemProps> = ({ task }) => {
      const categoryClasses: Record<string, string> = {
            'To Do': styles.toDo,
            'In Progress': styles.inProgress,
            'Review': styles.review,
            'Completed': styles.completed,
      };

      const categoryStyle = categoryClasses[task.category] || '';

      return (
            <div
                  className={`${styles.taskItem} ${categoryStyle}`}
                  title={task.name}
            >
                  {task.name}
            </div>
      );
};
