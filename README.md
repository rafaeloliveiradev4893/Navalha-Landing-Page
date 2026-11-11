# Navalha & Co.

Landing de portfólio para uma barbearia fictícia em Vila Madalena. Esta entrega é a **fase 1**: projeto no ar, Lenis integrado ao ScrollTrigger, tokens da marca e o layout estático de todas as seções. A coreografia de scroll (poste 3D, máquina, tesoura, navalha) entra nas fases seguintes.

A casa, a equipe, o telefone e o Instagram são inventados.

## Como rodar

```bash
npm install
npm run dev
```

O servidor de desenvolvimento sobe na porta **3847**.

```bash
npm run lint
npm run build
npm start
```

O build está pronto para a Vercel. `SITE_URL` é opcional: sem ela, o metadata usa a URL da Vercel ou `http://localhost:3847`.

## O que já responde ao scroll

- Lenis suaviza a rolagem e avisa o ScrollTrigger em `lenis.on("scroll", ScrollTrigger.update)`.
- `prefers-reduced-motion` desliga o smoothing (`respectReducedMotion`, padrão do Lenis) e zera transições.
- A linha dourada no topo acompanha o progresso da página.
- Âncoras do menu (`#casa`, `#servicos`, `#galeria`, `#equipe`, `#agenda`) usam o offset do header.
- A galeria rola na horizontal, com `data-lenis-prevent`, e aceita teclado.

## Ajuste fino (já no código)

Em `src/lib/constants.ts`:

| Valor | Agora | O que muda |
| --- | --- | --- |
| `lenis.lerp` | `0.085` | Mais baixo deixa o scroll mais pesado. Teste `0.06`–`0.12`. |
| `lenis.wheelMultiplier` | `0.9` | Distância de cada gesto da roda. |
| `lenis.touchMultiplier` | `1.05` | Inércia no toque. |
| `lenis.anchorOffset` | `-88` | Alinha com `scroll-margin-top: 5.5rem`. |
| `scrub.clipper` | `1` | Reservado para a máquina da fase 3. Ainda não anima. |
| `scrub.scissors` | `0.8` | Reservado para a abertura da tesoura. |
| `scrub.razor` | `1` | Reservado para o comparador antes/depois. |
| `scrub.gallery` | `1` | Reservado para o pin horizontal. |
| `scrub.counters` | `0.4` | Reservado para os números. |

Easings de revelação (máscara de título, cards) ainda não existem. Quando entrarem, o plano é `power3.out` nas entradas e scrub linear nas cenas presas ao scroll.

## Stack

Next.js (App Router), TypeScript, Tailwind, shadcn/ui, GSAP + ScrollTrigger, Lenis, Three.js com React Three Fiber (instalado, canvas na fase 2). Tipografia: Playfair Display e Inter via `next/font`.
