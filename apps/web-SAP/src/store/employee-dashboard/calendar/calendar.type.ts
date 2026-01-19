export type CalendarEvent = {
  id: string;
  title: string;
  start: string; // ISO date
  end: string;   // ISO date
  allDay?: boolean;
  description?: string;
};

export type CreateCalendarEventRequest = {
  title: string;
  start: string;
  end: string;
  allDay?: boolean;
  description?: string;
};

export type UpdateCalendarEventRequest =
  Partial<CreateCalendarEventRequest>;