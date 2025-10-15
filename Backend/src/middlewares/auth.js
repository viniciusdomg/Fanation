import jwt from 'jsonwebtoken';
import prisma from '../../prisma/cliente.js';

const authMiddleware = async (req, res, next) => {
  const { authorization } = req.headers;

  if (!authorization) {
    return res.status(401).json({ error: 'Token não fornecido.' });
  }

  const token = authorization.split(' ')[1];

  try {
    const { userId } = jwt.verify(token, process.env.JWT_SECRET);

    const user = await prisma.usuario.findUnique({ where: { id: userId } });
    if (!user) {
      return res.status(401).json({ error: 'Utilizador não encontrado.' });
    }

    req.user = user;

    
    const novoToken = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, {
      expiresIn: '1h',
    });

    res.setHeader('Authorization', `Bearer ${novoToken}`);

    next();
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      return res.status(401).json({ error: 'Sessão expirada. Por favor, faça login novamente.' });
    }
    return res.status(401).json({ error: 'Token inválido ou expirado.' });
  }
};

export default authMiddleware;