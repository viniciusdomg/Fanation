import { Router } from 'express';
const router = Router();
import validacoes from '../middlewares/validacoes.js';
import validator from '../validators/usuarioValidator.js';
import controller from '../controller/authController.js';

router.post('/register', validacoes.validate(validator.registrarSchema), controller.registrar);
router.post('/login', validacoes.validate(validator.loginSchema), controller.autenticar)

export default router;