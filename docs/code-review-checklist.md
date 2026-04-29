# Code Review Checklist — Biblioteca Pessoal

## 1. Objetivo deste documento

Este documento serve para rever a qualidade técnica do projeto Biblioteca Pessoal antes da entrega final.

A checklist foi adaptada a partir de uma guideline geral de code review, ajustando os pontos ao contexto deste projeto: uma aplicação web fullstack simples com HTML, CSS, JavaScript puro, Node.js, Express e LowDB.

O objetivo é garantir que o código está funcional, organizado, compreensível e alinhado com os requisitos do exercício.

---

## 2. Arquitetura e organização do projeto

### Responsabilidade única

- [ ] O ficheiro `index.js` está focado na lógica do servidor e nos endpoints.
- [ ] O ficheiro `pages/index.html` contém apenas a estrutura da página.
- [ ] O ficheiro `static/style.css` contém apenas estilos visuais.
- [ ] O ficheiro `static/app.js` contém apenas a lógica do frontend.
- [ ] A lógica de acesso ao `db.json` não está misturada com o HTML.
- [ ] A lógica visual não está misturada com o backend.

### Separação de camadas

- [ ] O frontend comunica com o backend apenas através de `fetch()`.
- [ ] O backend trata validações e persistência de dados.
- [ ] O ficheiro `db.json` é usado apenas como base de dados.
- [ ] Não existe lógica de base de dados diretamente no frontend.

### Estrutura do projeto

- [ ] A estrutura do projeto está organizada e fácil de perceber.
- [ ] A adaptação ao StackBlitz está documentada.
- [ ] Os nomes dos ficheiros são coerentes com a função de cada um.
- [ ] Não existem ficheiros desnecessários ou código morto.

---

## 3. Funcionalidades obrigatórias

### CRUD de livros

- [ ] A aplicação permite criar um novo livro.
- [ ] A aplicação permite listar todos os livros.
- [ ] A aplicação permite editar um livro existente.
- [ ] A aplicação permite excluir um livro.
- [ ] A lista de livros é atualizada automaticamente depois de criar, editar ou excluir.
- [ ] O formulário fica limpo depois de criar ou atualizar um livro.

### Campos do livro

- [ ] Cada livro tem um `id` gerado automaticamente.
- [ ] Cada livro tem `title`.
- [ ] Cada livro tem `author`.
- [ ] O campo `year` é opcional.
- [ ] O campo `genre` é opcional.
- [ ] Cada livro tem `createdAt`.
- [ ] O campo `createdAt` é gerado automaticamente no backend.

---

## 4. API e backend

### Endpoints

- [ ] `GET /books` devolve todos os livros.
- [ ] `POST /books` cria um novo livro.
- [ ] `PUT /books/:id` atualiza um livro existente.
- [ ] `DELETE /books/:id` remove um livro pelo ID.
- [ ] Os endpoints usam os métodos HTTP corretos.
- [ ] Os endpoints devolvem respostas JSON.

### Validações no backend

- [ ] O backend valida que `title` é obrigatório.
- [ ] O backend valida que `author` é obrigatório.
- [ ] O backend valida que `year`, quando preenchido, é numérico.
- [ ] O backend devolve erro quando os dados são inválidos.
- [ ] O backend devolve erro quando o livro não existe.
- [ ] O backend evita guardar livros vazios ou incompletos.

### Persistência com LowDB

- [ ] O projeto usa LowDB.
- [ ] O ficheiro `db.json` contém a chave `books`.
- [ ] Os livros criados são guardados no `db.json`.
- [ ] As edições são refletidas no `db.json`.
- [ ] As exclusões são refletidas no `db.json`.
- [ ] A aplicação consegue arrancar mesmo que o array `books` esteja vazio.

---

## 5. Frontend

### Interface

- [ ] A página tem um título claro.
- [ ] Existe um formulário para adicionar livros.
- [ ] O formulário permite preencher título, autor, ano e género.
- [ ] Existe uma área onde os livros são listados.
- [ ] Cada livro tem botões para editar e excluir.
- [ ] A interface é simples, funcional e compreensível.

### Interação com o utilizador

- [ ] O utilizador recebe feedback quando cria um livro.
- [ ] O utilizador recebe feedback quando edita um livro.
- [ ] O utilizador recebe feedback quando exclui um livro.
- [ ] O utilizador recebe feedback quando ocorre um erro.
- [ ] A exclusão pede confirmação antes de remover o livro.
- [ ] O modo de edição é claro para o utilizador.

### JavaScript frontend

- [ ] O frontend usa `fetch()` para comunicar com o backend.
- [ ] O código evita repetição desnecessária.
- [ ] As funções têm nomes claros.
- [ ] As variáveis têm nomes descritivos.
- [ ] O código é fácil de ler.
- [ ] Não existem variáveis genéricas como `x`, `item1`, `data2` sem contexto.

---

## 6. Segurança e validação de dados

### Inputs

- [ ] Os campos obrigatórios são validados no frontend.
- [ ] Os campos obrigatórios são validados no backend.
- [ ] Os valores recebidos do formulário são limpos com `trim()`.
- [ ] O ano é convertido e validado antes de ser guardado.
- [ ] O backend não confia apenas nas validações do frontend.

### Dados sensíveis

- [ ] A aplicação não recolhe dados pessoais sensíveis.
- [ ] Não existem passwords, tokens ou chaves privadas no código.
- [ ] Não existem dados sensíveis no `db.json`.

### Proteção básica

- [ ] O frontend usa `textContent` quando apresenta dados do utilizador.
- [ ] O código evita inserir HTML diretamente com dados fornecidos pelo utilizador.
- [ ] Os erros enviados ao utilizador são claros, mas não expõem detalhes internos desnecessários.

---

## 7. Performance e recursos

### Eficiência

- [ ] A listagem de livros é simples e adequada ao tamanho do projeto.
- [ ] Não existem loops desnecessários ou duplicados.
- [ ] A aplicação não faz pedidos repetidos sem necessidade.
- [ ] A lista só é recarregada quando necessário.

### Operações assíncronas

- [ ] As chamadas ao backend usam `async/await` ou Promises corretamente.
- [ ] Os erros das chamadas `fetch()` são tratados.
- [ ] A aplicação não bloqueia a interface durante operações simples.

---

## 8. Manutenção e legibilidade

### Clean code

- [ ] O código está formatado de forma consistente.
- [ ] Os nomes das funções explicam o que fazem.
- [ ] As funções são pequenas e focadas.
- [ ] O código evita duplicação.
- [ ] O código não tem comentários desnecessários.
- [ ] Comentários existentes ajudam a explicar decisões importantes.

### Consistência

- [ ] O estilo de escrita do código é consistente.
- [ ] Os nomes seguem uma lógica comum.
- [ ] O frontend e o backend usam nomes coerentes para os campos dos livros.
- [ ] Os endpoints usados no frontend correspondem aos endpoints definidos no backend.

---

## 9. Documentação

### Documentos técnicos

- [ ] `project-requirements.md` está atualizado.
- [ ] `tech-stack.md` está atualizado.
- [ ] `architecture.md` está atualizado.
- [ ] `progress.md` está atualizado.
- [ ] `code-review-checklist.md` está completo.
- [ ] O `README.md` será criado ou atualizado no final.

### README final

O README deve conter:

- [ ] Nome do projeto.
- [ ] Descrição da aplicação.
- [ ] Funcionalidades principais.
- [ ] Tecnologias usadas.
- [ ] Estrutura do projeto.
- [ ] Endpoints da API.
- [ ] Como correr no StackBlitz.
- [ ] Como correr com Docker, se aplicável.
- [ ] Screenshot da interface, se necessário.
- [ ] Autor.

---

## 10. Docker

Esta fase será tratada depois da aplicação estar funcional no StackBlitz.

- [ ] Existe `Dockerfile`.
- [ ] Existe `docker-compose.yml`.
- [ ] O `Dockerfile` usa `node:18`.
- [ ] A porta 3000 é exposta.
- [ ] O comando `npm start` é usado para arrancar a app.
- [ ] O `docker-compose.yml` mapeia a porta `3000:3000`.
- [ ] A aplicação pode correr com:

```bash
docker compose up --build
```
