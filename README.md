# Dicas da Brenda

## Descrição e objetivo

O **Dicas da Brenda** é um sistema pessoal para organizar dicas e categorias, desenvolvido como atividade prática do Projeto Integrador Extensionista II (PIE II).

O projeto possui frontend em Vite+, API Express, banco MySQL e login protegido por JWT.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript Vanilla
- Vite+
- Node.js
- Express
- MySQL
- JWT e bcryptjs
- dotenv
- Git e GitHub
- pnpm

## Estrutura básica

```text
dicasdabrenda/
├── assets/          # Imagens utilizadas pelo site
├── database/        # Estrutura e dados iniciais do banco
├── server/          # API Express
├── src/             # Código JavaScript e estilos do frontend
├── index.html       # Página inicial
├── vite.config.ts   # Configuração do Vite+ e proxy
├── package.json     # Scripts e dependências
├── .env.example     # Modelo das variáveis de ambiente
└── README.md        # Documentação do projeto
```

## Requisitos

- Node.js instalado
- pnpm instalado
- MySQL 8 ou superior

## Instalação das dependências

Na pasta do projeto, execute:

```powershell
pnpm install
```

## Configuração do arquivo `.env`

Crie um arquivo `.env` na raiz do projeto com base no `.env.example`:

```text
PORT=3000
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=dicasdabrenda
JWT_SECRET=troque_por_um_segredo_longo_e_aleatorio
JWT_EXPIRES_IN=8h
```

O arquivo `.env` contém informações locais e não deve ser enviado ao GitHub. Gere um segredo seguro com:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Criar o banco

No cliente MySQL:

```sql
SOURCE database/schema.sql;
SOURCE database/seed.sql;
```

Os arquivos também podem ser executados no MySQL Workbench, HeidiSQL ou DBeaver, nesta ordem.

## Iniciar a API

Em um terminal, execute:

```powershell
pnpm api
```

A API ficará disponível em `http://localhost:3000`.

A rota de verificação pode ser acessada em:

```text
http://localhost:3000/api/health
```

## Iniciar o frontend

Em outro terminal, execute:

```powershell
pnpm dev
```

A aplicação frontend ficará disponível em:

```text
http://localhost:5173
```

## Gerar a versão de produção

```powershell
pnpm build
```

Os arquivos compilados serão gerados na pasta `dist`, que não é enviada ao repositório.

## Verificar padronização

```powershell
pnpm exec vp check --fix
pnpm exec vp check
```

## Projeto Integrador Extensionista II

Este projeto foi desenvolvido como parte da disciplina Projeto Integrador Extensionista II (PIE II), do curso de Análise e Desenvolvimento de Sistemas.

O objetivo acadêmico é aplicar fundamentos de desenvolvimento web, integração entre frontend e backend, controle de versões e preparação do projeto para publicação em repositório remoto.

## Usuário de demonstração

| E-mail             | Senha          |
| ------------------ | -------------- |
| brenda@exemplo.com | dicasbrenda123 |

Para trocar a senha, gere um novo hash:

```powershell
node server\gerar-hash.js NOVA_SENHA
```

Substitua o valor de `senha_hash` em `database/seed.sql`.

## Rotas da API

| Método      | Rota              | Token |
| ----------- | ----------------- | ----- |
| GET         | `/api/health`     | Não   |
| POST        | `/api/auth/login` | Não   |
| GET         | `/api/categorias` | Sim   |
| GET, POST   | `/api/dicas`      | Sim   |
| PUT, DELETE | `/api/dicas/:id`  | Sim   |

O contrato da API está em `openapi.yaml`. Testes manuais podem ser feitos em `api.http`.

## Conteúdo ilustrativo

Os botões da página inicial abrem textos demonstrativos resumidos em linguagem própria, com links para referências abertas de leitura. Eles não representam conteúdo autoral da Brenda; os textos e materiais próprios serão adicionados posteriormente.

## Backup do banco

```powershell
mysqldump -u root -p dicasdabrenda > backup-dicasdabrenda.sql
```

Para restaurar:

```powershell
Get-Content backup-dicasdabrenda.sql | mysql -u root -p dicasdabrenda
```

## Repositório no GitHub

Código-fonte publicado em: [https://github.com/ArrudaBrenda15/dicas-da-brenda](https://github.com/ArrudaBrenda15/dicas-da-brenda)
