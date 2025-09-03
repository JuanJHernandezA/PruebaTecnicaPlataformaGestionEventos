import { Event, CreateEventRequest, UpdateEventRequest } from '../models/Event';
export declare class EventService {
    getAllEvents(): Promise<Event[]>;
    getEventById(id: number): Promise<Event>;
    createEvent(eventData: CreateEventRequest): Promise<Event>;
    updateEvent(id: number, eventData: UpdateEventRequest): Promise<Event>;
    deleteEvent(id: number): Promise<boolean>;
    private mapRowToEvent;
}
//# sourceMappingURL=eventService.d.ts.map