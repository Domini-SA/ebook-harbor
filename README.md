# Ebook Harbor HQ — site (Drop Anchor)

Landing page, checkout, biblioteca e página de ajuda do infoproduto "Drop Anchor — a practical guide to stress and
burnout recovery" (guia + workbook), na direção visual **A — Traço de Âncora** (a primeira do 05). Mesmo molde e stack do
`fit-bodys-pro`, `ebook-vault`, `ler-bem`, `motor-page`, `test-drive-hub` e `ler-amanha`.
Fonte do design: as telas exportadas em `figma/` (capa, 01 Overview, 02 Research, 03 Brand, 04 Sitemap, 05 Visual
Direction, 08 Development & Delivery, 09 Approval). O Figma não tem 06 (telas) nem 07 (design system): as telas abaixo do
hero e os componentes seguem o sitemap 04 e a linguagem do hero da direção A.

Copy do site em **en-US**, preço em USD, só cartão (regra do projeto). Comentários de código em pt-BR.

## Rodar

```bash
npm install        # o .npmrc já liga legacy-peer-deps
npm run dev        # http://localhost:5202
npm run checkout   # endpoint de pagamento em :8787 (o Vite proxia /api/* para ele)
npm run build      # tsc + vite build → dist/
npm run lint && npm run typecheck && npm test
```

## Stack

React 19 · Vite 8 · TypeScript (strict) · Tailwind CSS v4 · **Framer Motion** (`motion/react`) · fontes self-hosted
(@fontsource: Syne 800 para títulos, DM Sans 400/500/700 para texto — as fontes da direção A).

## Telas

| Rota | Conteúdo | Estados |
| --- | --- | --- |
| `/` | hero do 05 + seções do sitemap: sinais (sem diagnóstico), o que vem, como funciona, o que é / não é, autor, preço, FAQ, CTA final | sticky bar (mobile), banner de pagamento recusado (`?checkout=failed`) |
| `/checkout` | checkout 2thx de uma etapa | resumo → "Opening secure checkout…" → página hospedada · erro ao abrir; aviso de saúde visível |
| `/thanks` | confirmação | `?ref=` → "You’re in. Start with page one." + nº do pedido · sem `ref` → "We couldn’t find this order." |
| `/access` | login por link + biblioteca | e-mail → link enviado (mensagem genérica) · link expirado · arquivos a caminho · biblioteca · download sem conexão |
| `/help` | onde procurar ajuda | linhas de crise por país + findahelpline.com; **sem venda** nesta página |
| `/legal/terms` `/legal/privacy` `/legal/refund` `/legal/health-disclaimer` | legais (sitemap 04) | |
| qualquer outra | 404 | "This page drifted off." + início / Find help, `noindex` |

"Find help" está no topo e no rodapé de todas as páginas (04). URLs de demonstração: `/access?token=demo`,
`/access?token=expired`, `/access?order=pending`, `/access?download=fail`, `/thanks?ref=EH-DEMO`, `/?checkout=failed`.

## Direção A — Traço de Âncora

- Cores: Deep `#082580` (fundo, o mesmo azul da foto), Night `#061A5C`, Line `#FFC93C` (traço, CTA, workbook), Sky
  `#BFD0FF`, White. Seções claras em `#EEF2FF` com texto `#0B1640`.
- **Hero no desktop:** composição de proporção fixa 1280×700 em container query. Título, traço e foto escalam juntos, e
  o traço desenhado sai de baixo de "willpower." e encontra o traço da própria foto, que entra a 54% da altura dela.
  Abaixo de 1200 px o hero vira coluna única, e a foto fica com o traço dela.
- **Motion:** o traço se desenha uma vez, em 1,2 s, e fica parado. Os livros assentam depois dele e as seções entram com
  fade calmo. Nada salta nem repete. Com "reduzir movimento", tudo aparece completo.

## Conteúdo provisório e fictício

- **Foto PROVISÓRIA:** `public/img/hero-person*.webp` foi recortada da capa do Figma, onde é uma imagem gerada por IA.
  O 09 pede para trocar por foto licenciada **antes de publicar**; a tela mostra o selo "Provisional image".
- Marcados `FICTÍCIO` em `src/shared/content.ts`: preço US$29, título "Drop Anchor", e-mail, reembolso de 14 dias,
  autora "Maya Ellison" (sem credencial clínica inventada; a revisão clínica aparece como **pendente**), versão e textos
  legais.
- **Linhas de crise em `/help`:** números públicos conhecidos (988 nos EUA e no Canadá, Samaritans 116 123 no Reino
  Unido e na Irlanda, Lifeline 13 11 14 na Austrália) e o diretório findahelpline.com. O 09 marca "fontes da página /help,
  por país" como pendente: **verificar antes de publicar**.
- Tom de voz (03): sem "cure", "heal", "fix" nem prazo de resultado. O aviso de saúde aparece no hero, no preço, no
  checkout e no rodapé.

## Pagamento (2thx · Dominipay / Stripe Connect) — mesmo molde do gta-vi

A cobrança nasce no endpoint Node `server/checkout.mjs`, que chama a API do Dominipay
(`POST /api/wallet/deposit/payment`) e devolve o `checkout_url` da página hospedada do Stripe
Connect. O browser nunca vê `token`/`secret` e nenhum dado de cartão passa pelo site.

1. `/checkout`: a pessoa clica **Pay US$29** → `POST /api/checkout` com `{ product: 'guide', ref }` (ref `EH-…`).
2. O servidor monta `{ token, secret, amount, method_pay: 'card', postback, return_url }` e redireciona para o `checkout_url`.
3. O provedor devolve para `/thanks?ref=<pedido>`. Sem `ref` (ou `session_id`), `/thanks` mostra "We couldn’t find this order".
4. O `postback` aponta para `/api/webhook`, que hoje só registra o recebimento — liberar a biblioteca entra ali.

```bash
cp .env.example .env   # preencha DOMINIPAY_TOKEN, DOMINIPAY_SECRET e PUBLIC_SITE_URL
npm run checkout       # sobe o endpoint em :8787 (lê o .env)
npm run dev            # /api/* é proxiado para :8787 (também no npm run preview)
```

Sem as credenciais o endpoint responde `503 not_configured` e o checkout mostra um erro genérico — nada é cobrado.
O valor é definido no servidor (`PRICES` em `server/checkout.mjs`, `guide: 29`), não no cliente: o preço enviado pelo
browser é ignorado. Ao mudar `PRICE` em `src/shared/content.ts`, atualize os dois.

Em produção, o nginx faz `location /api/ → 127.0.0.1:8787` (ver `deploy/ebook-harbor.conf`) e o processo roda sob
systemd/supervisor.

## Diferenças conscientes em relação ao Figma

- O 08 propõe Astro + Cloudflare Pages; aqui seguimos o molde dos outros sites (React + Framer Motion, nginx + endpoint Node).
- O 04 lista estados de cartão no checkout (preenchendo, validação, recusado). Como o cartão é digitado na página do
  provedor, o `/checkout` daqui mostra só o resumo e o botão; o retorno recusado cai no banner da home.
- O 05 só desenha o hero. As demais seções e telas foram montadas a partir do sitemap 04 e da linguagem da direção A.
- Analytics não foi ligado: o 08 pede só eventos de checkout, e "se contratado".
