import { Router } from 'express';
import { PonenciaController } from '../controllers/ponenciaController';

const router = Router();
const ponenciaController = new PonenciaController();

// Rutas principales de ponencias
router.get('/', ponenciaController.getAllPonencias.bind(ponenciaController));
router.get('/:id', ponenciaController.getPonenciaById.bind(ponenciaController));
router.post('/', ponenciaController.createPonencia.bind(ponenciaController));
router.put('/:id', ponenciaController.updatePonencia.bind(ponenciaController));
router.delete('/:id', ponenciaController.deletePonencia.bind(ponenciaController));

// Rutas especializadas
router.get('/evento/:eventoId', ponenciaController.getPonenciasByEvento.bind(ponenciaController));
router.get('/ponente/:ponente', ponenciaController.getPonenciasByPonente.bind(ponenciaController));
router.get('/sala/:sala', ponenciaController.getPonenciasBySala.bind(ponenciaController));
router.get('/verificar-disponibilidad', ponenciaController.verificarDisponibilidadSala.bind(ponenciaController));

export default router;
