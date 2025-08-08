import React, { useMemo } from 'react';
import { format, isSameDay } from 'date-fns';
import { useTasks } from '../context/TaskContext';
import { TaskItem } from './TaskItem';
import styles from './DayTile.module.css';

interface DayTileProps {
      day: Date;
      isCurrentMonth: boolean;
}

export const DayTile: React.FC<DayTileProps> = ({ day, isCurrentMonth }) => {
      const { filteredTasks } = useTasks();
      const tasksForDay = useMemo(() => filteredTasks.filter(task => day >= task.start && day <= task.end), [filteredTasks, day]);
      const isToday = isSameDay(day, new Date());

      return (
            <div className={`${styles.dayTile} ${!isCurrentMonth ? styles.notCurrentMonth : ''}`}>
                  <span className={`${styles.dayNumber} ${isToday ? styles.isToday : ''}`}>{format(day, 'd')}</span>
                  <div className={styles.tasksContainer}>
                        {tasksForDay.map(task => <TaskItem key={task.id} task={task} />)}
                  </div>
            </div>
      );
};