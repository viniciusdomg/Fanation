import service from '../services/usuarioService.js';

const registrar = async (req, res) => {
    try {
        const novoUsuario = await service.registrar(req.body);
        res.status(201).json(novoUsuario);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};


const autenticar = async (req, res) => {
    try{
      const { email, senha } = req.body;
      const result = await service.autenticar(email, senha);

      res.status(200).json(result);
    }catch (err){
      res.status(401).json({ error: err.message });
    }
}


export default {
  registrar,
  autenticar
};