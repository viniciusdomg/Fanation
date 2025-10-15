import prisma from '../../prisma/cliente.js';

const create = async (dadosUsuario) => {
  const { email, senha } = dadosUsuario;
  const usuario = await prisma.usuario.create({
    data: {
      email,
      senha,
    },
  });
  return usuario;
};

const findByEmail = async (email) => {
  const usuario = await prisma.usuario.findUnique({
    where: { email: email },
  });
  return usuario;
};

const deleteById = async (id) => {
    await prisma.usuario.delete({
        where: { id: id },
    });
};


export default {
  create,
  findByEmail,
  deleteById,
};