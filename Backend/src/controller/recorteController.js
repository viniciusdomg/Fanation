import service from '../services/recorteService.js';

const criaRecorte = async (req, res) => {
    try {
        const novoRecorte = await service.create(req.body);
        res.status(201).json(novoRecorte);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

const atualizaRecorte = async (req, res) => {
  try {
    const { id } = req.params;
    const atualizadoRecorte = await service.update(parseInt(id), req.body);
    res.status(200).json(atualizadoRecorte);
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Recorte não encontrado para atualizar' });
    }
    res.status(500).json({ error: error.message });
  }
};

const getAllRecortes = async (req, res) => {
  try {
    const dados = await service.findAll(req.query);
    res.status(200).json(dados);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getRecorteById = async (req, res) => {
  try {
    const { id } = req.params;
    const recorte = await service.findById(parseInt(id));

    if (!recorte) {
      return res.status(404).json({ error: 'Recorte não encontrado' });
    }
    res.status(200).json(recorte);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getGerarImagemRecortes = async (req, res) => {
  try {
    const recorte = await service.findRecortesGerarImagem(req.query);

    if (!recorte) {
      return res.status(404).json({ error: 'Recortes não encontrado' });
    }
    res.status(200).json(recorte);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getRecorteCount = async (req, res) => {
  try {
    const counts = await service.getCountByStatus();
    res.status(200).json(counts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

const deleteById = async (req, res) => {
    try{
        const {id} = req.params;
        const recorteDeletado = await service.deleteById(parseInt(id));

        if (!recorteDeletado) {
            return res.status(404).json({ error: 'Recorte não encontrado' });
        }
        res.status(200).json(`Recorte de id ${recorteDeletado.id} deletado com sucesso`);
    }catch (error){
        res.status(500).json({ error: error.message });
    }
};

const uploadRecorteImagem = async (req, res) => {
  try {
    const { id } = req.params;
    if (!req.file) {
      return res.status(400).json({ error: 'Nenhum arquivo de imagem enviado.' });
    }

    const updatedRecorte = await service.uploadImagem(parseInt(id), req.file);
    res.status(200).json(updatedRecorte);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export default {
  criaRecorte,
  getAllRecortes,
  getRecorteById,
  deleteById,
  atualizaRecorte,
  uploadRecorteImagem,
  getRecorteCount,
  getGerarImagemRecortes
};