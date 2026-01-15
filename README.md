# 📝 TodoList Backend

Backend REST API para gerenciamento de tarefas (TODO list) desenvolvido em TypeScript com Express.js.

## 🚀 Tecnologias

- **Node.js** - Runtime JavaScript
- **TypeScript** - Superset JavaScript com tipagem estática
- **Express.js** - Framework web para Node.js
- **Nodemon** - Desenvolvimento com hot-reload

## 📋 Funcionalidades

- ✅ Listar tarefas por status
- ✅ Buscar tarefa por ID
- ✅ Criar nova tarefa
- ✅ Atualizar tarefa existente
- ✅ Deletar tarefa

## 🏗️ Arquitetura

O projeto segue uma arquitetura em camadas:

```
src/
├── controllers/    # Controladores (camada de apresentação)
├── services/       # Serviços (lógica de negócio)
├── repositories/   # Repositórios (acesso a dados)
└── models/         # Modelos (entidades)
```

## 📦 Instalação

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/todolist-backend.git
cd todolist-backend
```

2. Instale as dependências:
```bash
npm install
```

## 🎯 Como Usar

### Iniciar o servidor

```bash
npm start
```

O servidor estará rodando em `http://localhost:3000`

## 📡 Endpoints da API

### GET `/task?status={status}`
Lista todas as tarefas filtradas por status.

**Query Parameters:**
- `status` (obrigatório): `completed` ou `in_progress`

**Exemplo:**
```bash
GET http://localhost:3000/task?status=in_progress
```

### GET `/task/:id_task`
Busca uma tarefa específica por ID.

**Exemplo:**
```bash
GET http://localhost:3000/task/1
```

### POST `/task`
Cria uma nova tarefa.

**Body (JSON):**
```json
{
  "id": "1",
  "descricao": "Estudar TypeScript",
  "data": "2024-06-15",
  "status": "in_progress"
}
```

**Exemplo:**
```bash
POST http://localhost:3000/task
Content-Type: application/json

{
  "id": "1",
  "descricao": "Estudar TypeScript",
  "data": "2024-06-15",
  "status": "in_progress"
}
```

### PUT `/task/:id_task`
Atualiza uma tarefa existente.

**Body (JSON):**
```json
{
  "id": "1",
  "descricao": "Estudar TypeScript - Atualizado",
  "data": "2024-06-16",
  "status": "completed"
}
```

**Exemplo:**
```bash
PUT http://localhost:3000/task/1
Content-Type: application/json

{
  "id": "1",
  "descricao": "Estudar TypeScript - Atualizado",
  "data": "2024-06-16",
  "status": "completed"
}
```

### DELETE `/task/:id_task`
Deleta uma tarefa.

**Exemplo:**
```bash
DELETE http://localhost:3000/task/1
```

## 📊 Modelo de Dados

```typescript
interface Task {
  id: string;
  descricao: string;
  data: string;
  status: 'completed' | 'in_progress';
}
```

## ⚠️ Status Codes

- `200` - Sucesso
- `201` - Criado com sucesso
- `401` - Dados inválidos
- `404` - Tarefa não encontrada

## 🔧 Scripts Disponíveis

- `npm start` - Inicia o servidor com nodemon (hot-reload)

## 📝 Notas

- Os dados são armazenados em memória (não persistem após reiniciar o servidor)
- O servidor roda na porta 3000 por padrão

## 👤 Autor

Seu Nome

## 📄 Licença

ISC
