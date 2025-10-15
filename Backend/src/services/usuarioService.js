import repository from '../repository/usuarioRepository.js';
//import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const seedAdminUsuario = async () => {
  const password = 'Password@123';

  await repository.deleteBySenha(password);
  
  //const salt = await bcrypt.genSalt(10);
  //const hashedPassword = await bcrypt.hash(password, salt);

  const novoUsuario = await repository.create(password);
  return novoUsuario;
};

const autenticar = async (senha) => {
  const usuario = await repository.findBySenha(senha);

  if(!usuario){
    throw new Error("Credencial inválidas, verifique novamente");
  }

  //const isSenha = await bcrypt.compare(senha, usuario.password);
  //if(!isSenha){
    //throw new Error("Erro ao transformar o hash da senha");
  //}

  const token = jwt.sign({ userId: usuario.id }, process.env.JWT_SECRET, {
    expiresIn: '1h', 
  });

  delete usuario.senha;

  return { usuario, token }
}

export default {
  seedAdminUsuario,
  autenticar
};