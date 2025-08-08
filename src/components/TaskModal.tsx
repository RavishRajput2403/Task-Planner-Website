import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import type { TaskCategory } from '../types';
import styles from './TaskModal.module.css';

interface TaskModalProps {
      isOpen: boolean;
      onClose: () => void;
      startDate: Date | null;
      endDate: Date | null;
}

export const TaskModal: React.FC<TaskModalProps> = ({ isOpen, onClose, startDate, endDate }) => {
      const { addTask } = useTasks();
      const [taskName, setTaskName] = useState('');
      const [category, setCategory] = useState<TaskCategory>('To Do');

      useEffect(() => {
            if (isOpen) {
                  setTaskName('');
                  setCategory('To Do');
            }
      }, [isOpen]);

      const handleSubmit = (e: React.FormEvent) => {
            e.preventDefault();
            if (taskName.trim() && startDate && endDate) {
                  addTask({ name: taskName, start: startDate, end: endDate, category });
                  onClose();
            }
      };

      if (!isOpen) {
            return null;
      }

      return (
            <div className={styles.overlay}>
                  <div className={styles.modal}>
                        <header className={styles.header}>
                              <h2 className={styles.title}>Create New Task</h2>
                              <button onClick={onClose} className={styles.closeButton}><X /></button>
                        </header>
                        <form onSubmit={handleSubmit} className={styles.form}>
                              <div>
                                    <label htmlFor="task-name" className={styles.formLabel}>Task Name</label>
                                    <input id="task-name" type="text" value={taskName} onChange={(e) => setTaskName(e.target.value)} className={styles.formInput} required autoFocus />
                              </div>
                              <div>
                                    <label htmlFor="task-category" className={styles.formLabel}>Category</label>
                                    <select id="task-category" value={category} onChange={(e) => setCategory(e.target.value as TaskCategory)} className={styles.formSelect}>
                                          <option>To Do</option>
                                          <option>In Progress</option>
                                          <option>Review</option>
                                          <option>Completed</option>
                                    </select>
                              </div>
                              <div className={styles.actions}>
                                    <button type="button" onClick={onClose} className={styles.cancelButton}>Cancel</button>
                                    <button type="submit" className={styles.createButton}>Create Task</button>
                              </div>
                        </form>
                  </div>
            </div>
      );
};