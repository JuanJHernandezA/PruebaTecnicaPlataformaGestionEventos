import { Request, Response } from 'express';
export declare class EventController {
    private eventService;
    constructor();
    getAllEvents(req: Request, res: Response): Promise<void>;
    getEventById(req: Request, res: Response): Promise<void>;
    createEvent(req: Request, res: Response): Promise<void>;
    updateEvent(req: Request, res: Response): Promise<void>;
    deleteEvent(req: Request, res: Response): Promise<void>;
}
//# sourceMappingURL=eventController.d.ts.map