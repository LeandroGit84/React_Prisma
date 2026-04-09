# ⚛️ React Prisma App

Aplicação fullstack utilizando **React + Prisma**, focada em construção de interfaces modernas conectadas a banco de dados de forma simples, tipada e escalável.

---

## 🚀 Sobre o projeto

O **React Prisma App** é um projeto que integra front-end e back-end, utilizando React no cliente e Prisma como ORM para comunicação com o banco de dados.

A ideia é construir uma aplicação moderna, onde o front conversa com o banco de forma organizada, segura e performática.

---

## 🧠 O que é o Prisma?

O **Prisma** é um ORM moderno que facilita o acesso ao banco de dados com tipagem forte e queries mais simples. ([GitHub][1])

Ele permite:

* Criar modelos de dados
* Gerar queries automaticamente
* Fazer migrações de banco
* Trabalhar com TypeScript com segurança

---

## 🧩 Stack utilizada

### Front-end

* React ⚛️
* JavaScript / TypeScript
* CSS

### Back-end

* Node.js
* Prisma ORM
* Banco de dados (SQLite / PostgreSQL / MongoDB)

---

## ⚙️ Funcionalidades

* Integração entre front-end e banco de dados
* CRUD completo (Create, Read, Update, Delete)
* Manipulação de dados via Prisma
* Estrutura escalável para projetos reais

---

## 📂 Estrutura do projeto

```bash
📁 React_Prisma
 ├── 📁 frontend
 ├── 📁 backend
 ├── 📁 prisma
 ├── package.json
 └── README.md
```

---

## 🛠️ Como rodar o projeto

### 1. Clone o repositório

```bash
git clone https://github.com/LeandroGit84/React_Prisma.git
```

### 2. Acesse a pasta

```bash
cd React_Prisma
```

---

### 3. Instale as dependências

```bash
npm install
```

---

### 4. Configure o banco de dados

Crie um arquivo `.env` com:

```env
DATABASE_URL="file:./dev.db"
```

---

### 5. Rode as migrations

```bash
npx prisma migrate dev
```

---

### 6. Inicie o projeto

```bash
npm run dev
```

---

## 🔄 Exemplo de uso com Prisma

```js
const users = await prisma.user.findMany()
```

Simples, limpo e poderoso 💥

---

## 🎯 Objetivo

Esse projeto foi desenvolvido com foco em:

* Aprender integração fullstack
* Dominar Prisma
* Estrurar aplicações reais
* Evoluir para projetos mais complexos (APIs, SaaS, etc.)

---

## 📈 Melhorias futuras

* Autenticação (login e cadastro) 🔐
* Deploy completo (Vercel + banco em nuvem) ☁️
* Integração com API externa
* Dashboard interativo 📊
* Refatoração para TypeScript completo

---

## 👨‍💻 Autor

Leandro Santos
🚀 Em evolução constante no mundo do desenvolvimento

---

## ⭐ Contribuição

Contribuições são bem-vindas!
Abra uma issue ou envie um pull request.

---

## 📜 Licença

Projeto para fins de estudo.

[1]: https://github.com/prisma/prisma?utm_source=chatgpt.com "GitHub - prisma/prisma: Next-generation ORM for Node.js & TypeScript | PostgreSQL, MySQL, MariaDB, SQL Server, SQLite, MongoDB and CockroachDB"
