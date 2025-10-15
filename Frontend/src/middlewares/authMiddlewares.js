// src/middlewares/authMiddleware.js
import jwt from 'jsonwebtoken';
import prisma from '../../prisma/cliente.js';

const authMiddleware = async (req, res, next) => {
  const { authorization } = req.headers;

  if (!authorization) {
    return res.status(401).json({ error: 'Token não fornecido.' });
  }

  // O token vem no formato "Bearer TOKEN_AQUI"
  const token = authorization.split(' ')[1];

  try {
    // eslint-disable-next-line no-undef
    const { userId } = jwt.verify(token, process.env.JWT_SECRET);

    // Verifica se o utilizador do token realmente existe no banco de dados
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      return res.status(401).json({ error: 'Utilizador não encontrado.' });
    }

    // Anexa os dados do utilizador à requisição para uso futuro
    req.user = user;

    next(); // Se tudo estiver certo, continua para o controller
  } catch (error) {
    return res.status(401).json({ error: 'Token inválido ou expirado.' + error });
  }
};

export default authMiddleware;