import prisma from '../../prisma/cliente.js';

const create = async (senha) => {
  const usuario = await prisma.usuario.create({
    data: {
      senha: senha,
    },
  });
  return usuario;
};

const findBySenha = async (senha) => {
  const usuario = await prisma.usuario.findUnique({
    where: { senha: senha },
  });
  return usuario;
};

const deleteBySenha = async (senha) => {
    await prisma.usuario.deleteMany({
        where: { senha: senha },
    });
};


export default {
  create,
  findBySenha,
  deleteBySenha,
};