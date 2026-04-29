# Architecture — Biblioteca Pessoal

## 1. Objetivo deste documento

Este documento descreve a arquitetura da aplicação Biblioteca Pessoal.

O objetivo é explicar como o frontend, o backend e a base de dados comunicam entre si.

## 2. Visão geral da arquitetura

A aplicação segue uma arquitetura fullstack simples, composta por três partes principais:

- Frontend
- Backend
- Base de dados em ficheiro JSON

Fluxo geral:

```txt
Utilizador
   ↓
Frontend HTML/CSS/JS
   ↓ fetch()
Backend Node.js + Express
   ↓
LowDB
   ↓
db.json
```
