import { Ponencia, CreatePonenciaRequest, UpdatePonenciaRequest } from '../models/Ponencia';
export declare class PonenciaService {
    getAllPonencias(): Promise<Ponencia[]>;
    getPonenciaById(id: number): Promise<Ponencia>;
    getPonenciasByEvento(eventoId: number): Promise<Ponencia[]>;
    createPonencia(ponenciaData: CreatePonenciaRequest): Promise<Ponencia>;
    updatePonencia(id: number, ponenciaData: UpdatePonenciaRequest): Promise<Ponencia>;
    deletePonencia(id: number): Promise<boolean>;
    getPonenciasByPonente(ponente: string): Promise<Ponencia[]>;
    getPonenciasBySala(sala: string): Promise<Ponencia[]>;
    verificarDisponibilidadSala(sala: string, fechaInicio: Date, fechaFin: Date, ponenciaId?: number): Promise<boolean>;
    private mapRowToPonencia;
}
//# sourceMappingURL=ponenciaService.d.ts.map