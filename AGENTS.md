# clone-tabnews-ia

Clone do [TabNews](https://tabnews.com.br), projeto prático do [curso.dev](https://curso.dev), implementado com agentes de IA. O TabNews é uma comunidade de tecnologia com publicações, comentários e votação por TabCoins.

## Tecnologias

- Next.js com App Router (pasta `app/`)
- React
- JavaScript, sem TypeScript
- npm
- Node.js 26.15.1 (LTS), fixado no `engines` do `package.json` (o CI lê dali) e no `.nvmrc` (para o `nvm use`)
- PostgreSQL 19, no Docker (banco local)

## Comandos

- `npm install`: instala as dependências
- `npm run dev`: servidor de desenvolvimento
- `npm run build`: build de produção
- `npm start`: serve o build de produção
- `npm test`: faz o build, sobe o servidor, roda os testes com o Vitest e desliga o servidor (precisa do banco no ar: `npm run db:up`)
- `npm run db:up`: sobe o banco local e espera ele ficar pronto (credenciais no `.env.development`, criado a partir do `.env.example`)
- `npm run db:down`: desliga o banco local, sem apagar os dados
- `npm run lint`: analisa o código com o ESLint
- `npm run format`: formata os arquivos com o Prettier
- `npm run format:check`: verifica a formatação, sem alterar arquivos

## Testes

- Toda rota precisa de um teste E2E, que acessa o servidor e o banco de verdade, sem mocks. Os testes ficam em `tests/`, no caminho da rota (ex.: `/api/v1/status` em `tests/api/v1/status.test.js`).

## Git

- Siga o GitHub Flow: todo trabalho é feito numa branch nova, criada a partir da `main` atualizada (`git switch main && git pull` antes de criar a branch), e entra na `main` por pull request.
- Depois do merge, apague a branch local e a remota.
