# Fanation - Gerenciador de Recortes de Imagens

Este é um sistema web full-stack desenvolvido como solução para o Desafio Técnico da SeuBoné. A aplicação permite gerenciar recortes de produtos, fazer upload de imagens associadas e visualizar uma montagem final das peças em camadas.

## Funcionalidades Desenvolvidas

-   **Autenticação de Usuário:** Sistema de login seguro utilizando JWT (JSON Web Tokens).
-   **Gerenciamento de Peças (CRUD):**
    -   Criação, leitura, atualização e exclusão de recortes.
    -   Soft delete (ativar/desativar) e exclusão permanente.
-   **Upload de Imagens:** Integração com Firebase Storage para upload e armazenamento de imagens.
-   **Geração de Chave Única:** Criação automática de uma chave para cada peça baseada em seus atributos (ex: `americano-frente-linho-azul-marinho`).
-   **Visualização em Camadas:** Montagem dinâmica de imagens sobrepostas com base em uma ordem de exibição, utilizando CSS `z-index`.
-   **Busca e Filtragem:** A listagem de peças permite busca por texto, filtro por status (ativos/inativos) e ordenação.
-   **Interface Responsiva:** O layout se adapta a diferentes tamanhos de tela, de dispositivos móveis a desktops.

## Stack

**Backend:**
-   **Node.js** com **Express**
-   **Prisma** como ORM
-   **PostgreSQL** como banco de dados
-   **Firebase Admin SDK** para integração com o Storage
-   **JWT (jsonwebtoken)** para autenticação
-   **Zod** para validação de esquemas
-   **Multer** para upload de arquivos

**Frontend:**
-   **React** com **Vite**
-   **React Router** para gerenciamento de rotas
-   **Tailwind CSS** para estilização
-   **Axios** para requisições HTTP

---

## Como Rodar o Projeto Localmente

Siga os passos abaixo para configurar e executar a aplicação na sua máquina.

### Pré-requisitos

-   **Node.js** (versão 18 ou superior)
-   **npm** ou **yarn**
-   **PostgreSQL** instalado e rodando localmente.
-   Uma conta no **Firebase** com um projeto criado e o **Storage** habilitado.

### 1. Clonar o Repositório

```bash
git clone [https://github.com/seu-usuario/seu-repositorio.git](https://github.com/seu-usuario/seu-repositorio.git)
cd seu-repositorio
```

### 2. Configuração do Backend

#### a. Instalar Dependências
Navegue até a pasta do backend e instale as dependências.
```bash
cd Backend
npm install
```

#### b. Configurar Firebase
1.  Vá até o seu projeto no [console do Firebase](https://console.firebase.google.com/).
2.  Clique na engrenagem (Configurações do projeto) > **Contas de serviço**.
3.  Clique em **"Gerar nova chave privada"**. Um arquivo `.json` será baixado.
4.  Renomeie este arquivo para `firebase-credentials.json` e mova-o para a raiz da pasta `Backend`.

#### c. Configurar Variáveis de Ambiente
Crie um arquivo chamado `.env` na raiz da pasta `Backend` e adicione as seguintes variáveis:

```env
# String de conexão com seu banco de dados PostgreSQL
# Formato: postgresql://USUARIO:SENHA@HOST:PORTA/NOME_DO_BANCO?schema=public
DATABASE_URL="postgresql://docker:docker@localhost:5432/fanation?schema=public"

# Uma chave secreta para assinar os tokens JWT (pode ser qualquer string segura)
JWT_SECRET="SUA_CHAVE_SECRETA_AQUI"

# Porta em que o servidor irá rodar (opcional, padrão 3001)
PORT=3001
```

#### d. Migrar o Banco de Dados
Execute o comando do Prisma para criar as tabelas no seu banco de dados.
```bash
npx prisma migrate dev
```

#### e. (Opcional) Popular o Banco com um Usuário Admin
Execute o script de seed para criar um usuário administrador inicial.
```bash
npx prisma db seed
```
A senha padrão definida no projeto é `Password@123`.

### 3. Configuração do Frontend

#### a. Instalar Dependências
Abra um **novo terminal**, navegue até a pasta do frontend e instale as dependências.
```bash
cd Frontend
npm install
```
*O frontend não precisa de um arquivo `.env`, pois a URL da API já está configurada no `src/services/api.js` para `http://localhost:3001`.*

### 4. Executando a Aplicação

Você precisará de dois terminais abertos.

#### a. Iniciar o Backend
No terminal da pasta `Backend`:
```bash
npm run dev
```
O servidor estará rodando em `http://localhost:3001`.

#### b. Iniciar o Frontend
No terminal da pasta `Frontend`:
```bash
npm run dev
```
A aplicação estará acessível em `http://localhost:5173` (ou outra porta indicada pelo Vite).

Acesse `http://localhost:5173` no seu navegador, faça o login com a senha (`Password@123` se você usou o seed) e comece a usar o sistema!
