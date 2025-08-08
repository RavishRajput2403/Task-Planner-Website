import React, { useState } from 'react';
import { isSameMonth } from 'date-fns';
import { useCalendar } from '../hooks/useCalendar';
import { DayTile } from './DayTile';
import styles from './MonthView.module.css';

interface MonthViewProps {
      currentDate: Date;
      onDateSelect: (start: Date, end: Date) => void;
}

export const MonthView: React.FC<MonthViewProps> = ({ currentDate, onDateSelect }) => {
      const { days, monthStart } = useCalendar(currentDate);
      const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      const [dragStartDate, setDragStartDate] = useState<Date | null>(null);

      return (
            <div className={styles.monthGrid} onMouseLeave={() => setDragStartDate(null)}>
                  {weekdays.map(day => <div key={day} className={styles.weekdayHeader}>{day}</div>)}
                  {days.map((day, i) => (
                        <div key={i} className={styles.dayCellWrapper} onMouseDown={() => isSameMonth(day, monthStart) && setDragStartDate(day)} onMouseUp={() => {
                              if (dragStartDate && isSameMonth(day, monthStart)) {
                                    onDateSelect(dragStartDate < day ? dragStartDate : day, dragStartDate > day ? dragStartDate : day);
                              }
                              setDragStartDate(null);
                        }}>
                              <DayTile day={day} isCurrentMonth={isSameMonth(day, monthStart)} />
                        </div>
                  ))}
            </div>
      );
};