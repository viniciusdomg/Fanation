import prisma from '../../prisma/cliente.js';

const create = async (recorteData) => {
  const novoRecorte = await prisma.recorte.create({
    data: recorteData,
  });
  return novoRecorte;
};

const update = async (id, updateData) => {
  const atualizadoRecorte = await prisma.recorte.update({
    where: { id },
    data: updateData,
  });
  return atualizadoRecorte;
};

const findAll = async (where, orderBy, pageSize, skip) => {
  const [recortes, total] = await prisma.$transaction([
    prisma.recorte.findMany({
      where,
      orderBy,
      skip,
      take: pageSize,
    }),
    prisma.recorte.count({ where }),
  ]);
  return { recortes, total };
};

const findById = async (id) => {
  const recorte = await prisma.recorte.findUnique({
    where: { id },
  });
  return recorte;
};

const findByIds = async (ids) => {
  const recortes = await prisma.recorte.findMany({
    where: { id: { in: ids } }
  });
  return recortes;
}

const countByStatus = async (id) => {
  const [total, ativos, inativos] = await prisma.$transaction([
    prisma.recorte.count(),
    prisma.recorte.count({ where: { status: true } }),
    prisma.recorte.count({ where: { status: false } }),
  ]);
  return { total, ativos, inativos }
}

const deleteById = async (id) => {
    const recorteDeletado = await prisma.recorte.delete({
        where: { id },
    });
    console.log(recorteDeletado)
    return recorteDeletado;
}

const uploadImagem = async (id, publicUrl) => {
  const updatedRecorte = await prisma.recorte.update({
    where: { id },
    data: { imageUrl: publicUrl },
  });

  return updatedRecorte;
}

export default {
  create,
  findAll,
  findById,
  deleteById,
  update,
  uploadImagem,
  countByStatus,
  findByIds,
};