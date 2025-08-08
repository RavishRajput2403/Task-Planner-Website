import { useMemo } from 'react';
import { startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval } from 'date-fns';

export const useCalendar = (currentDate: Date) => {
      const calendarData = useMemo(() => {
            const monthStart = startOfMonth(currentDate);
            const monthEnd = endOfMonth(monthStart);
            const startDate = startOfWeek(monthStart);
            const endDate = endOfWeek(monthEnd);
            const days = eachDayOfInterval({ start: startDate, end: endDate });
            return { days, monthStart };
      }, [currentDate]);

      return calendarData;
};