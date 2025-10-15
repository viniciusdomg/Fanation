import service from '../src/services/usuarioService.js';
import prisma from '../prisma/cliente.js'; 

async function main() {  
  await service.seedAdminUsuario();
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    console.log('Seed finalizado.');
  });