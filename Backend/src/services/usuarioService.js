import repository from '../repository/usuarioRepository.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const registrar = async (dadosUsuario) => {
  const { nome, email, senha } = dadosUsuario;

  const usuarioExistente = await repository.findByEmail(email);
  if (usuarioExistente) {
    throw new Error("E-mail já cadastrado.");
  }

  const salt = await bcrypt.genSalt(10);
  const senhaCriptografada = await bcrypt.hash(senha, salt);

  const novoUsuario = await repository.create({
    email,
    senha: senhaCriptografada,
  });

  delete novoUsuario.senha;
  return novoUsuario;
};

const autenticar = async (email, senha) => {
  const usuario = await repository.findByEmail(email);

  if (!usuario) {
    throw new Error("Informe um email e senha corretos.");
  }

  const senhaValida = await bcrypt.compare(senha, usuario.senha);
  if (!senhaValida) {
    throw new Error("Informe um email e senha corretos.");
  }

  const token = jwt.sign({ userId: usuario.id }, process.env.JWT_SECRET, {
    expiresIn: '1h',
  });

  delete usuario.senha;

  return { usuario, token };
};

export default {
  registrar,
  autenticar
};