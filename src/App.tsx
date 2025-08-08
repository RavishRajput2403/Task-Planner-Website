import React, { useState } from 'react';
import { TaskProvider } from './context/TaskContext';
import { FilterPanel } from './components/FilterPanel';
import { Calendar } from './components/Calendar';
import { TaskModal } from './components/TaskModal';
import styles from './App.module.css';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDates, setSelectedDates] = useState<{ start: Date | null, end: Date | null }>({ start: null, end: null });

  const handleDateSelect = (start: Date, end: Date) => {
    setSelectedDates({ start, end });
    setIsModalOpen(true);
  };

  return (
    <TaskProvider>
      <div className={styles.appContainer}>
        <FilterPanel />
        <main className={styles.mainContent}>
          <Calendar onDateSelect={handleDateSelect} />
        </main>
        <TaskModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          startDate={selectedDates.start}
          endDate={selectedDates.end}
        />
      </div>
    </TaskProvider>
  );
};

export default App;