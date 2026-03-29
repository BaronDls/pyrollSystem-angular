export interface CreateCalendarEventDTO {
  title: string;
  date: Date;
  description?: string;
}

export interface CalendarEventResponseDTO {
  id: string;
  title: string;
  date: Date;
  description?: string;
  createdAt: Date;
}
