import { Component } from '@angular/core';
import { CalendarHeaderComponent } from '../components/calendarHeader/calendar-header.component';
import { CalendarGridComponent } from '../components/calendarGrid/calendar-grid.component';
@Component({
  selector: 'app-calendar-page',
  templateUrl: './calendar-page.component.html',
  imports: [CalendarHeaderComponent, CalendarGridComponent],
})
export class CalendarPageComponent {}
