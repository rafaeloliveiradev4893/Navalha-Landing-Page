# Navalha & Co.

Landing de portfólio para uma barbearia fictícia em Vila Madalena. A fase 1 deixou o layout, os tokens e o Lenis. A fase 2 acrescenta o loader da navalha e o hero com poste 3D. A fase 3 faz a máquina descer com o scroll. A fase 4 abre a tesoura nos serviços e leva a navalha pelo antes e depois. A galeria horizontal não prende mais o scroll vertical do mouse.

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
- A galeria rola na horizontal (arraste, trackpad ou setas) sem bloquear a rolagem vertical do mouse.
- O loader desenha uma linha com a navalha e abre o hero em duas metades (`clip-path`).
- No desktop, o poste 3D gira e o pente acompanha o mouse. O CTA "Agendar horário" é magnético. No celular, ou com `prefers-reduced-motion`, o poste fica no traço 2D.
- Entre o hero e a casa, a máquina desce com o scroll e o fundo escuro abre em `clip-path`. No celular a máquina é um desenho; com movimento reduzido essa faixa some.
- Nos serviços, a tesoura abre com o scroll e cada corte troca o card. No antes/depois, a navalha anda na horizontal e revela a foto de saída. Com movimento reduzido, as duas seções ficam estáticas.
- A galeria anda na horizontal conforme a página desce, e a toalha sai de cada foto. Os cards da equipe inclinam no hover e abrem num corte. O pente revela os números. Uma navalha desenha o contorno do formulário.

## Ajuste fino (já no código)

Em `src/lib/constants.ts`:

| Valor | Agora | O que muda |
| --- | --- | --- |
| `lenis.lerp` | `0.085` | Mais baixo deixa o scroll mais pesado. Teste `0.06`–`0.12`. |
| `lenis.wheelMultiplier` | `0.9` | Distância de cada gesto da roda. |
| `lenis.touchMultiplier` | `1.05` | Inércia no toque. |
| `lenis.anchorOffset` | `-88` | Alinha com `scroll-margin-top: 5.5rem`. |
| `hero.scrub` | `0.65` | Atraso do parallax do hero. `true` cola na rolagem. |
| `hero.revealDuration` | `1.05` | Abertura do clip-path, ease `power3.inOut`. |
| `hero.lineDuration` | `0.95` | Subida de cada linha do título, ease `power3.out`. |
| `hero.lineStagger` | `0.12` | Intervalo entre as linhas. |
| `hero.magneticRadius` | `120` | Distância em px em que o CTA começa a seguir o ponteiro. |
| `hero.magneticStrength` | `0.38` | Quanto o botão se desloca em direção ao cursor. |
| `hero.loaderCapMs` | `1700` | Teto de espera do loader. |
| `scrub.clipper` | `1` | Suavidade da máquina, em segundos. `true` cola no scroll. A abertura termina em 86% do trecho. |
| `scrub.scissors` | `0.8` | Suavidade da tesoura, em segundos. A abertura da lâmina segue o progresso. |
| `scrub.razor` | `1` | Suavidade da navalha no antes/depois. Ela vai de 10% a 88% da largura. |
| `scrub.gallery` | `1` | Suavidade do pin horizontal. A toalha sai conforme a foto entra. |
| `scrub.counters` | `0.4` | O pente revela os números. `true` cola no scroll. |

O título do hero já usa `power3.out`. As cenas presas ao scroll que ainda não existem (máquina, tesoura, navalha) continuam com scrub linear.

## Stack

Next.js (App Router), TypeScript, Tailwind, shadcn/ui, GSAP + ScrollTrigger, Lenis, Three.js com React Three Fiber. Tipografia: Playfair Display e Inter via `next/font`.
