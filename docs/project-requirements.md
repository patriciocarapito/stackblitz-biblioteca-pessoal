# Project Requirements — Biblioteca Pessoal

## 1. Nome do projeto

Biblioteca Pessoal

## 2. Objetivo

Desenvolver uma aplicação web fullstack simples que permita ao utilizador gerir o seu acervo pessoal de livros.

A aplicação deve permitir criar, visualizar, editar e remover livros, usando uma arquitetura simples com frontend, backend e persistência de dados em ficheiro JSON.

## 3. Contexto do exercício

Este projeto faz parte de um exercício prático de Vibe Coding.

O objetivo não é criar uma aplicação complexa, mas sim demonstrar a construção de uma solução fullstack funcional, organizada e compreensível.

O projeto será executado no StackBlitz, usando o template Express.

## 4. Tecnologias obrigatórias

A aplicação deve usar:

- HTML
- CSS
- JavaScript puro
- Node.js
- Express
- LowDB
- JSON como base de dados local
- StackBlitz como ambiente principal de execução

## 5. Funcionalidades obrigatórias

A aplicação deve permitir:

- Criar um novo livro
- Listar todos os livros
- Editar um livro existente
- Excluir um livro
- Guardar os dados no ficheiro `db.json`
- Atualizar a interface após cada operação

## 6. Estrutura mínima de um livro

Cada livro deve conter os seguintes campos:

| Campo     | Tipo      | Obrigatório | Descrição                            |
| --------- | --------- | ----------- | ------------------------------------ |
| id        | string    | Sim         | Identificador gerado automaticamente |
| title     | string    | Sim         | Título do livro                      |
| author    | string    | Sim         | Nome do autor                        |
| year      | number    | Não         | Ano de publicação                    |
| genre     | string    | Não         | Género literário                     |
| createdAt | timestamp | Sim         | Data de criação do registo           |

## 7. Validações obrigatórias

A aplicação deve validar, no mínimo:

- O campo `title` é obrigatório
- O campo `author` é obrigatório
- O campo `year`, quando preenchido, deve ser numérico

## 8. Endpoints obrigatórios

A API deve disponibilizar os seguintes endpoints:

| Método | Endpoint     | Descrição                   |
| ------ | ------------ | --------------------------- |
| GET    | `/books`     | Lista todos os livros       |
| POST   | `/books`     | Cria um novo livro          |
| PUT    | `/books/:id` | Atualiza um livro existente |
| DELETE | `/books/:id` | Remove um livro pelo ID     |

## 9. Requisitos do frontend

O frontend deve:

- Ter uma única página principal
- Ser feito com HTML, CSS e JavaScript puro
- Não usar frameworks como React, Vue ou Angular
- Usar `fetch()` para comunicar com o backend
- Permitir adicionar, listar, editar e excluir livros
- Atualizar a lista automaticamente após cada operação

## 10. Requisitos do backend

O backend deve:

- Usar Node.js
- Usar Express
- Usar `express.json()`
- Correr na porta 3000
- Expor os endpoints CRUD necessários
- Validar os campos obrigatórios
- Persistir os dados através do LowDB

## 11. Base de dados

A base de dados será um ficheiro JSON local chamado:

```txt
db.json
```
