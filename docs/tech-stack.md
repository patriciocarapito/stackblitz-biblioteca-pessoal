# Tech Stack — Biblioteca Pessoal

## 1. Objetivo deste documento

Este documento descreve as tecnologias usadas no projeto Biblioteca Pessoal e explica o papel de cada uma na aplicação.

O objetivo é manter o projeto simples, compreensível e alinhado com os requisitos do exercício.

## 2. Resumo da stack

| Camada        | Tecnologia      | Função                                      |
| ------------- | --------------- | ------------------------------------------- |
| Frontend      | HTML            | Estrutura da interface                      |
| Frontend      | CSS             | Estilização da aplicação                    |
| Frontend      | JavaScript puro | Interatividade e comunicação com a API      |
| Backend       | Node.js         | Ambiente de execução JavaScript no servidor |
| Backend       | Express         | Criação do servidor e dos endpoints         |
| Base de dados | LowDB           | Persistência de dados em ficheiro JSON      |
| Base de dados | db.json         | Ficheiro onde os livros são guardados       |
| Ambiente      | StackBlitz      | Desenvolvimento e execução online           |
| Documentação  | Markdown        | Documentação técnica do projeto             |

## 3. Frontend

O frontend será desenvolvido com:

- HTML
- CSS
- JavaScript puro

Não serão usadas frameworks como React, Vue ou Angular.

A interface será responsável por:

- Mostrar o formulário de criação/edição de livros
- Apresentar a lista de livros
- Permitir editar um livro
- Permitir excluir um livro
- Comunicar com o backend através de `fetch()`

## 4. Backend

O backend será desenvolvido com:

- Node.js
- Express

O servidor será responsável por:

- Servir a página principal da aplicação
- Servir ficheiros estáticos, como CSS e JavaScript
- Expor os endpoints da API
- Receber pedidos do frontend
- Validar dados obrigatórios
- Criar, listar, editar e remover livros

## 5. Base de dados

A persistência será feita com:

- LowDB
- Ficheiro `db.json`

O LowDB permite usar um ficheiro JSON como uma base de dados simples.

Neste projeto, o ficheiro `db.json` terá a seguinte estrutura inicial:

```json
{
  "books": []
}
```
