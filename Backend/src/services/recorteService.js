import repository from "../repository/recorteRepository.js";
import bucket from "../config/firebase.js";
import { resourceUsage } from "process";


const create = async (novoRecorte) => {
  const recorte = await repository.create(novoRecorte);
  return recorte;
}

const update = async (id, recorteAtualizado) => {
  const recorte = await repository.update(id, recorteAtualizado);
  return recorte;
}

const findById = async (id) => {
  const recorte = await repository.findById(id);
  if (!recorte) return null;
  const [recorteComUrl] = await addSignedUrlsToRecortes([recorte]);
  return recorteComUrl;
}

const findRecortesGerarImagem = async (params) => {
  const ids = params.ids;
  if (!ids) {
    return [];
  }
  
  const idList = ids.split(',').map(id => parseInt(id.trim()));
  const recortes = await repository.findByIds(idList);

  if (recortes.length === 0) {
    return [];
  }

  const primeiroTipoProduto = recortes[0].tipoProduto;

  const todosDoMesmoTipo = recortes.every(
    (recorte) => recorte.tipoProduto === primeiroTipoProduto
  );

  if (!todosDoMesmoTipo) {
    throw new Error("Não é possível gerar a imagem: os recortes selecionados não são do mesmo tipo de produto.");
  }

  const recortesComUrls = await addSignedUrlsToRecortes(recortes);
  return recortesComUrls;
}

const findAll = async (filtros) => {
  const where = {};
  const orderBy = {};
  const page = parseInt(filtros.page) || 1;
  const pageSize = parseInt(filtros.pageSize) || 10;
  const skip = (page - 1) * pageSize;

  if (filtros.tipoProduto) {
    where.tipoProduto = filtros.tipoProduto;
  }

  if (filtros.search && filtros.search.trim() !== '') {
    where.OR = [
      { key: { contains: filtros.search, mode: 'insensitive' } },
      { sku: { contains: filtros.search, mode: 'insensitive' } },
      { tipoProduto: { contains: filtros.search, mode: 'insensitive' } },
    ];
  }

  if (filtros.status) {
    if (filtros.status === 'ativo') {
      where.status = true;
    } else if (filtros.status === 'inativo') {
      where.status = false;
    }
  }

  if (filtros.sortBy) {
    orderBy[filtros.sortBy] = filtros.sortOrder || 'asc';
  } else {
    orderBy.ordemExibicao = 'asc';
  }

  const { recortes, total } = await repository.findAll(where, orderBy, pageSize, skip);

  const recortesComUrls = await addSignedUrlsToRecortes(recortes);

  const totalPages = Math.ceil(total / pageSize)

  return {
    data: recortesComUrls,
    total,
    page,
    totalPages,
  };
};

const getCountByStatus = async (id) => {
  return await repository.countByStatus();
}

const deleteById = async (id) => {
  const recorte = await repository.findById(id);
  if (!recorte) {
    throw new Error("Recorte não encontrado.");
  }

  if (recorte.imageUrl) {
    try {
      await bucket.file(recorte.imageUrl).delete();
    } catch (error) {
      console.error("Erro ao deletar a imagem do Storage:", error);
      throw new Error("Erro ao deletar a imagem do Storage.");
    }
  }

  const recorteDeletado = await repository.deleteById(id);
  return recorteDeletado;
}

const uploadImagem = async (id, file) => {
  const recorte = await repository.findById(id);
  if (!recorte) {
    throw new Error("Recorte não encontrado para fazer o upload da imagem.");
  }

  const fileName = `assets/${recorte.key}.png`;

  const blob = bucket.file(fileName);

  await new Promise((resolve, reject) => {
    const blobStream = blob.createWriteStream({
      resumable: false,
    });

    blobStream.on('error', (err) => {
      reject(err);
    });

    blobStream.on('finish', () => {
      resolve();
    });

    blobStream.end(file.buffer);
  });

  const recorteAtualizado = await repository.uploadImagem(id, fileName);
  return recorteAtualizado;
}

const addSignedUrlsToRecortes = async (recortes) => {
  if (!recortes || recortes.length === 0) {
    return [];
  }

  const options = {
    version: 'v4',
    action: 'read',
    expires: Date.now() + 60 * 60 * 1000,
  };

  const promises = recortes.map(async (recorte) => {
    if (recorte.imageUrl) {
      try {
        const [signedUrl] = await bucket.file(recorte.imageUrl).getSignedUrl(options);
        return { ...recorte, imageUrl: signedUrl };
      } catch (error) {
        console.error("Erro ao gerar URL assinada para:", recorte.imageUrl, error);
        return { ...recorte, imageUrl: null };
      }
    }
    return recorte;
  });

  return Promise.all(promises);
};

export default {
  findAll,
  findById,
  create,
  update,
  deleteById,
  uploadImagem,
  getCountByStatus,
  findRecortesGerarImagem,
};