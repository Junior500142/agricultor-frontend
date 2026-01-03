Sistema CRUD de Agricultores
Sistema completo para gerenciamento de agricultores desenvolvido com Node.js (NestJS) no backend e React (Next.js) no frontend.
🚀 Tecnologias
Backend

NestJS - Framework Node.js robusto
TypeORM - ORM com suporte a migrations
MySQL - Banco de dados relacional
Class Validator - Validações de dados
TypeScript - Tipagem estática

Frontend

Next.js 14 - Framework React moderno
TypeScript - Tipagem estática
Tailwind CSS - Estilização
React Hook Form - Gerenciamento de formulários
Axios - Requisições HTTP
Sonner - Notificações toast

📋 Funcionalidades
✅ Listagem de agricultores com design moderno em cards
✅ Cadastro de novos agricultores
✅ Edição de agricultores existentes
✅ Exclusão com confirmação
✅ Validação de CPF/CNPJ
✅ Formatação automática de CPF/CNPJ e telefone
✅ Validações de campos obrigatórios
✅ Design responsivo e moderno
✅ Arquitetura MVC com Patterns Service e Repository
✅ Migrations para controle do banco de dados
🛠️ Instalação
Pré-requisitos

Node.js 18+ instalado
MySQL instalado e rodando
npm ou yarn

Passo 1: Clonar o repositório
bashgit clone <seu-repositorio>
cd <pasta-do-projeto>
Passo 2: Configurar o Backend
bashcd agricultor-backend

# Instalar dependências
npm install

# Criar arquivo .env
cp .env.example .env

# Editar o .env com suas credenciais do MySQL
# DB_HOST=localhost
# DB_PORT=3306
# DB_USERNAME=root
# DB_PASSWORD=sua_senha
# DB_DATABASE=agricultores_db
Passo 3: Criar o banco de dados
bash# Acesse o MySQL
mysql -u root -p

# Crie o banco de dados
CREATE DATABASE agricultores_db;
exit;
Passo 4: Rodar as migrations
bash# Dentro da pasta agricultor-backend
npm run build
npm run typeorm migration:run
Passo 5: Configurar o Frontend
bash# Voltar para a raiz e entrar no frontend
cd ../agricultor-frontend

# Instalar dependências
npm install

# Criar arquivo .env.local
echo "NEXT_PUBLIC_API_URL=http://localhost:3001/api" > .env.local
🚀 Executando o Projeto
Terminal 1 - Backend
bashcd agricultor-backend
npm run start:dev
O backend estará rodando em: http://localhost:3001
Terminal 2 - Frontend
bashcd agricultor-frontend
npm run dev
O frontend estará rodando em: http://localhost:3000
📁 Estrutura do Projeto
Backend (agricultor-backend/)
src/
├── agricultores/
│   ├── dto/
│   │   ├── create-agricultor.dto.ts
│   │   └── update-agricultor.dto.ts
│   ├── entities/
│   │   └── agricultor.entity.ts
│   ├── repositories/
│   │   └── agricultor.repository.ts
│   ├── agricultores.controller.ts
│   ├── agricultores.service.ts
│   └── agricultores.module.ts
├── common/
│   └── validators/
│       └── cpf-cnpj.validator.ts
├── config/
│   └── database.config.ts
├── migrations/
│   └── 1234567890123-CreateAgricultores.ts
├── app.module.ts
└── main.ts
Frontend (agricultor-frontend/)
src/
├── app/
│   ├── page.tsx
│   └── layout.tsx
├── components/
│   ├── AgricultorForm.tsx
│   ├── AgricultorList.tsx
│   └── ConfirmModal.tsx
├── services/
│   └── api.service.ts
└── utils/
    └── validation.utils.ts
🎨 Design e UX
O sistema foi desenvolvido com foco em:

Interface moderna e limpa com gradientes e sombras suaves
Cards interativos para melhor visualização dos dados
Feedback visual com animações e transições
Responsividade total para mobile, tablet e desktop
Cores temáticas usando tons de verde (agricultura)
Ícones intuitivos do Lucide React
Notificações toast para feedback de ações

🔒 Validações Implementadas

CPF/CNPJ com validação de dígitos verificadores
Campos obrigatórios marcados visualmente
Formatação automática durante digitação
Verificação de duplicidade de CPF/CNPJ
Validação de estados brasileiros
Confirmação antes de excluir

📝 Endpoints da API
MétodoEndpointDescriçãoGET/api/agricultoresLista todos os agricultoresGET/api/agricultores/:idBusca agricultor por IDPOST/api/agricultoresCria novo agricultorPATCH/api/agricultores/:idAtualiza agricultorDELETE/api/agricultores/:idExclui agricultor
🧪 Testando a API
Você pode testar usando curl, Postman ou Insomnia:
bash# Listar todos
curl http://localhost:3001/api/agricultores

# Criar novo
curl -X POST http://localhost:3001/api/agricultores \
  -H "Content-Type: application/json" \
  -d '{
    "razaoSocial": "Fazenda Exemplo LTDA",
    "nomeFantasia": "Fazenda Exemplo",
    "cnpjCpf": "12345678901",
    "celular": "(65) 99999-9999",
    "cidade": "Rondonópolis",
    "estado": "MT"
  }'
🚀 Deploy
Backend (Opções)

Heroku
Railway
Render
AWS EC2
DigitalOcean

Frontend (Opções)

Vercel (recomendado para Next.js)
Netlify
AWS Amplify

Banco de Dados (Opções)

PlanetScale
AWS RDS
Railway PostgreSQL/MySQL

👥 Contribuindo

Fork o projeto
Crie uma branch para sua feature (git checkout -b feature/AmazingFeature)
Commit suas mudanças (git commit -m 'Add some AmazingFeature')
Push para a branch (git push origin feature/AmazingFeature)
Abra um Pull Request