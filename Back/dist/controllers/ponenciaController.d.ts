import { Request, Response } from 'express';
export declare class PonenciaController {
    private ponenciaService;
    constructor();
    getAllPonencias(req: Request, res: Response): Promise<void>;
    getPonenciaById(req: Request, res: Response): Promise<void>;
    getPonenciasByEvento(req: Request, res: Response): Promise<void>;
    createPonencia(req: Request, res: Response): Promise<void>;
    updatePonencia(req: Request, res: Response): Promise<void>;
    deletePonencia(req: Request, res: Response): Promise<void>;
    getPonenciasByPonente(req: Request, res: Response): Promise<void>;
    getPonenciasBySala(req: Request, res: Response): Promise<void>;
    verificarDisponibilidadSala(req: Request, res: Response): Promise<void>;
}
//# sourceMappingURL=ponenciaController.d.ts.map