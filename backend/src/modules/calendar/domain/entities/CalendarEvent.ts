// Placeholder para CalendarEvent entity
export class CalendarEvent {
  constructor(
    public readonly id: string,
    public readonly title: string,
    public readonly date: Date,
    public readonly description?: string,
    public readonly createdAt: Date = new Date(),
  ) {}

  static create(
    id: string,
    title: string,
    date: Date,
    description?: string,
  ): CalendarEvent {
    return new CalendarEvent(id, title, date, description, new Date());
  }
}
