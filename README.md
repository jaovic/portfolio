# Portfolio — João Vitor

Portfólio pessoal focado em posicionamento de **engenheiro back-end de sistemas de alta escala** (pagamentos, plataformas financeiras, arquiteturas multi-tenant).

Single-page, bilíngue (PT/EN), dark-first com estética "engineering".

## Stack

- **Next.js 15** (App Router) + **React 19**
- **Tailwind CSS v4**
- **TypeScript**
- `lucide-react` (ícones)
- i18n e tema próprios (Context + `localStorage`), sem dependências extras

## Rodando localmente

```bash
npm install
npm run dev
```

Abre em `http://localhost:3000`.

## Build

```bash
npm run build
npm run start
```

## Estrutura

```
src/
  app/          # layout, page, providers, globals
  components/   # Nav, Hero, About, Expertise, Experience, Work, Contact, Footer
  data/         # content.ts — todo o conteúdo bilíngue em um só lugar
  lib/          # i18n e theme (providers + hooks)
```

Para editar o conteúdo (experiência, case studies, métricas), basta mexer em [`src/data/content.ts`](src/data/content.ts).

## Deploy

Otimizado para [Vercel](https://vercel.com) — importar o repositório e fazer deploy, sem configuração extra.
