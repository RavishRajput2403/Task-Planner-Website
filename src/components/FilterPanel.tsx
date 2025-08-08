import React from 'react';
import { useTasks } from '../context/TaskContext';
import type { TaskCategory } from '../types';
import styles from './FilterPanel.module.css';

export const FilterPanel: React.FC = () => {
      const { filters, setFilters } = useTasks();
      const categories: TaskCategory[] = ['To Do', 'In Progress', 'Review', 'Completed'];

      return (
            <aside className={styles.panel}>
                  <h2 className={styles.title}>Task Planner</h2>
                  <div>
                        <label className={styles.label}>Search by Name</label>
                        <input type="text" value={filters.searchQuery} onChange={e => setFilters(p => ({ ...p, searchQuery: e.target.value }))} className={styles.searchInput} />
                  </div>
                  <div>
                        <h3 className={styles.label}>Filter by Category</h3>
                        {categories.map(cat => (
                              <label key={cat} className={styles.checkboxLabel}>
                                    <input type="checkbox" checked={filters.categories.includes(cat)} onChange={() => setFilters(p => ({ ...p, categories: p.categories.includes(cat) ? p.categories.filter(c => c !== cat) : [...p.categories, cat] }))} />
                                    {cat}
                              </label>
                        ))}
                  </div>
                  <div>
                        <label className={styles.label}>Filter by Duration</label>
                        <select value={filters.duration} onChange={e => setFilters(p => ({ ...p, duration: e.target.value as any }))} className={styles.select}>
                              <option value="any">Any Duration</option>
                              <option value="1-week">Within 1 week</option>
                              <option value="2-weeks">Within 2 weeks</option>
                              <option value="3-weeks">Within 3 weeks</option>
                        </select>
                  </div>
            </aside>
      );
};