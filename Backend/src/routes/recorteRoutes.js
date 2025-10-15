import { Router } from 'express';
const router = Router();
import controller from '../controller/recorteController.js';
import upload from '../middlewares/upload.js';
import validacoes from '../middlewares/validacoes.js';
import recorteValidator from '../validators/recorteValidator.js';
import authMiddleware from '../middlewares/auth.js';

router.use(authMiddleware);

router.post('/', validacoes.validate(recorteValidator.createRecorteSchema), controller.criaRecorte);

router.get('/', controller.getAllRecortes);

router.get('/stats', controller.getRecorteCount);

router.get('/ids', validacoes.validateParams(recorteValidator.findRecortesByIdsSchema), controller.getGerarImagemRecortes);

router.put('/:id', validacoes.validate(recorteValidator.updateRecorteSchema), controller.atualizaRecorte);

router.get('/:id', validacoes.validateParams(recorteValidator.searchByIdSchema), controller.getRecorteById);

router.delete('/:id', validacoes.validateParams(recorteValidator.searchByIdSchema), controller.deleteById);

router.patch('/:id/upload', validacoes.validateParams(recorteValidator.searchByIdSchema), upload.single('imagem'), controller.uploadRecorteImagem);

export default router;