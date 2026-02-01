# Projeto Final - API de Empréstimo de Livros

Este projeto é uma API RESTful para gerenciamento de empréstimos de livros, desenvolvida como parte do curso "Aplicações Web com NodeJS" da OneBitCode.

## Tecnologias Utilizadas

- **Node.js**: Ambiente de execução JavaScript.
- **Express**: Framework web para Node.js.
- **JWT (JSON Web Token)**: Autenticação segura.
- **Bcrypt**: Hash de senhas.
- **UUID**: Identificadores únicos.
- **Dotenv**: Gerenciamento de variáveis de ambiente.

## Instalação e Configuração

1.  **Clone o repositório** (se aplicável) ou navegue até a pasta do projeto.

2.  **Instale as dependências**:
    Execute o seguinte comando no terminal para instalar as bibliotecas necessárias listadas no `package.json`:

    ```bash
    npm install
    ```

3.  **Configuração do Ambiente (.env)**:
    Certifique-se de ter um arquivo `.env` na raiz do projeto com as seguintes variáveis (exemplo):
    ```env
    PORT=3000
    JWT_KEY=sua_chave_secreta_aqui
    ```

## Como Rodar

Para iniciar o servidor em modo de desenvolvimento (com _watch_ para reiniciar automaticamente ao salvar alterações):

```bash
npm run dev
```

O servidor iniciará (por padrão) em `http://localhost:3000` (ou na porta definida no `.env`).

## Documentação da API

A API possui rotas para Autenticação, Gerenciamento de Livros e Gerenciamento de Empréstimos.

### Prefixo da API

Todas as rotas de livros e empréstimos estão sob o prefixo `/api`.
As rotas de autenticação estão sob o prefixo `/auth`.

---

### Autenticação (`/auth`)

| Método | Rota             | Descrição                                   | Corpo da Requisição (JSON)                             |
| :----- | :--------------- | :------------------------------------------ | :----------------------------------------------------- |
| POST   | `/auth/register` | Registra um novo usuário                    | `{ "name": "...", "email": "...", "password": "..." }` |
| POST   | `/auth/login`    | Autentica um usuário e retorna um Token JWT | `{ "email": "...", "password": "..." }`                |

---

### Livros (`/api/books`)

| Método | Rota             | Descrição                  | Corpo da Requisição (JSON) / Params                            |
| :----- | :--------------- | :------------------------- | :------------------------------------------------------------- |
| GET    | `/api/books`     | Lista todos os livros      | -                                                              |
| GET    | `/api/books/:id` | Exibe detalhes de um livro | `id` (param)                                                   |
| POST   | `/api/books`     | Cria um novo livro         | `{ "title": "...", "author": "...", "quantityAvailable": 10 }` |
| PUT    | `/api/books/:id` | Atualiza dados de um livro | `id` (param), `{ "title": "...", ... }`                        |
| DELETE | `/api/books/:id` | Remove um livro            | `id` (param)                                                   |

---

### Empréstimos (`/api/loans`)

> **Nota**: A rota de criação de empréstimo (`POST /api/loans`) exige autenticação (Token JWT).

| Método | Rota                    | Descrição                                     | Header / Auth                   | Corpo (JSON) / Params |
| :----- | :---------------------- | :-------------------------------------------- | :------------------------------ | :-------------------- |
| GET    | `/api/loans`            | Lista todos os empréstimos                    | -                               | -                     |
| GET    | `/api/loans/:id`        | Exibe detalhes de um empréstimo               | -                               | `id` (param)          |
| POST   | `/api/loans`            | Cria um novo empréstimo (Usuario autenticado) | `Authorization: Bearer <token>` | `{ "bookId": "..." }` |
| PUT    | `/api/loans/:id/return` | Devolve um livro (finaliza empréstimo)        | -                               | `id` (param)          |

## Estrutura do Projeto

- `src/controllers`: Lógica de controle das requisições.
- `src/models`: Modelos de dados (simulados em memória/arrays neste projeto).
- `src/routes`: Definição das rotas da API.
- `src/middlewares`: Middlewares (ex: verificação de auth, tratamento de erro).
- `src/errors`: Classes de erro personalizadas.
