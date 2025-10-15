import service from '../services/usuarioService.js';

const autenticar = async (req, res) => {
    try{
      const { nomeIdentificador, senha } = req.body;
      const result = await service.autenticar(senha);

      res.status(200).json(result);
    }catch (err){
      res.status(401).json({ error: err.message });
    }
}

export default {
  autenticar
};