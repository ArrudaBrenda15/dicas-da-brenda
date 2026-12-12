# Dicas da Brenda

## Descrição e objetivo

O **Dicas da Brenda** é um site pessoal com dicas, ideias e conteúdos úteis para o cotidiano, desenvolvido como atividade prática do Projeto Integrador Extensionista II (PIE II).

A proposta permite apresentar conteúdos visuais de forma simples e possui estrutura preparada para futuras expansões.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript Vanilla
- Vite+
- Node.js
- Express
- dotenv
- Git e GitHub
- pnpm

## Estrutura básica

```text
dicasdabrenda/
├── assets/          # Imagens utilizadas pelo site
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

## Instalação das dependências

Na pasta do projeto, execute:

```powershell
pnpm install
```

## Configuração do arquivo `.env`

Crie um arquivo `.env` na raiz do projeto com base no `.env.example`:

```text
PORT=3000
```

O arquivo `.env` contém informações locais e não deve ser enviado ao GitHub.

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

## Repositório no GitHub

Código-fonte publicado em: [https://github.com/ArrudaBrenda15/dicas-da-brenda](https://github.com/ArrudaBrenda15/dicas-da-brenda)
