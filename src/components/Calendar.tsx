import React, { useState } from 'react';
import { format, addMonths, subMonths } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { MonthView } from './MonthView';
import styles from './Calendar.module.css';

interface CalendarProps {
      onDateSelect: (start: Date, end: Date) => void;
}

export const Calendar: React.FC<CalendarProps> = ({ onDateSelect }) => {
      const [currentDate, setCurrentDate] = useState(new Date(2025, 7, 8));

      return (
            <div className={styles.calendar}>
                  <header className={styles.header}>
                        <h2 className={styles.headerTitle}>{format(currentDate, 'MMMM yyyy')}</h2>
                        <div className={styles.headerNav}>
                              <button onClick={() => setCurrentDate(subMonths(currentDate, 1))}><ChevronLeft /></button>
                              <button onClick={() => setCurrentDate(addMonths(currentDate, 1))}><ChevronRight /></button>
                        </div>
                  </header>
                  <MonthView currentDate={currentDate} onDateSelect={onDateSelect} />
            </div>
      );
};