"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ponenciaController_1 = require("../controllers/ponenciaController");
const router = (0, express_1.Router)();
const ponenciaController = new ponenciaController_1.PonenciaController();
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
exports.default = router;
//# sourceMappingURL=ponenciaRoutes.js.map