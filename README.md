# Biblioteca Pessoal

## Como correr no StackBlitz

1. Abrir o projeto no StackBlitz.
2. Confirmar que o ficheiro `package.json` contém as dependências `express` e `lowdb`.
3. Executar:

```bash
npm start
```

## 1. Descrição

Biblioteca Pessoal é uma aplicação web fullstack simples que permite gerir um acervo pessoal de livros.

A aplicação permite:

- Registar livros
- Visualizar livros registados
- Editar livros existentes
- Excluir livros
- Guardar os dados num ficheiro JSON local

Este projeto foi desenvolvido como exercício prático de Vibe Coding, com foco na construção de uma aplicação end-to-end usando frontend, backend e persistência de dados.

---

## 2. Tecnologias usadas

| Camada          | Tecnologia      |
| --------------- | --------------- |
| Frontend        | HTML            |
| Frontend        | CSS             |
| Frontend        | JavaScript puro |
| Backend         | Node.js         |
| Backend         | Express         |
| Base de dados   | LowDB           |
| Persistência    | db.json         |
| Ambiente online | StackBlitz      |

---

## 3. Funcionalidades

A aplicação permite realizar um CRUD completo de livros:

| Funcionalidade | Descrição                                |
| -------------- | ---------------------------------------- |
| Criar          | Adicionar um novo livro                  |
| Listar         | Visualizar todos os livros registados    |
| Editar         | Atualizar os dados de um livro existente |
| Excluir        | Remover um livro da biblioteca           |

---

## 4. Estrutura de dados de um livro

Cada livro tem a seguinte estrutura:

```json
{
  "id": "string",
  "title": "string",
  "author": "string",
  "year": 1949,
  "genre": "string",
  "createdAt": "timestamp"
}
```
