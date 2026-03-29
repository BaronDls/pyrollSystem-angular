import { CalendarEvent } from '../entities/CalendarEvent';

export interface ICalendarEventRepository {
  create(event: CalendarEvent): Promise<CalendarEvent>;
  findAll(): Promise<CalendarEvent[]>;
  findById(id: string): Promise<CalendarEvent | null>;
  findByDate(date: Date): Promise<CalendarEvent[]>;
  update(id: string, event: Partial<CalendarEvent>): Promise<CalendarEvent | null>;
  delete(id: string): Promise<boolean>;
}
