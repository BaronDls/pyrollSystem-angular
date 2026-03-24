import { Component } from '@angular/core';
import { startOfMonth, lastDayOfMonth, startOfWeek, endOfWeek, eachDayOfInterval } from 'date-fns';
type CalendarDay = {
  id: string;
  value: number;
  isCurrentMonth: boolean;
};

@Component({
  selector: 'app-calendar-grid',
  templateUrl: './calendar-grid.component.html',
  host: { class: 'h-full' },
})
export class CalendarGridComponent {
  weeks = ['Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab', 'Dom'];
  days: CalendarDay[];

  constructor() {
    this.days = this.calculateDays(2026, 0); // January 2026
  }
  private calculateDays(year: number, month: number): CalendarDay[] {
    const currentDate = new Date(year, month);
    const start = startOfMonth(currentDate);
    const end = lastDayOfMonth(currentDate);
    const startWeek = startOfWeek(start, { weekStartsOn: 1 });
    const endWeek = endOfWeek(end, { weekStartsOn: 1 });

    const intervalOfDates = eachDayOfInterval({ start: startWeek, end: endWeek });
    return intervalOfDates.map((date) => ({
      id: date.getTime().toString(),
      value: date.getDate(),
      isCurrentMonth: date.getMonth() === currentDate.getMonth(),
    }));
  }
}
