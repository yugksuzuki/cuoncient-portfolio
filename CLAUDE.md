# Portfólio Cuoncient — contexto do projeto

> Lido automaticamente pelo Claude Code. Fale português (BR) com o Gui.
> Última revisão: 10/09/2026.

## O que é

Site de portfólio da **Cuoncient**, a agência do Guilherme Keidi Suzuki (Gui).
Página única, estática, sem build. O visual nasceu de um design que o Gui mantém
no Canva; o código é a implementação dele e já andou além.

## Estado atual

**No ar em https://cuoncient-portfolio.vercel.app** — repositório público
`github.com/yugksuzuki/cuoncient-portfolio` ligado à Vercel, republicando a cada
`git push`. As 11 seções montadas, responsivo verificado de 360px a 1440px sem
rolagem horizontal, imagens todas carregando. O que falta está em "Pendências", no fim.

## Stack

HTML + CSS + JS puros. Zero dependências, zero build. Live Server no VS Code
para desenvolver; Vercel para publicar (sem build command, sem output directory).

## Estrutura

```
index.html      11 seções
styles.css      bloco TOKENS no topo, depois estilos na ordem das seções
script.js       nav grudada + botão do WhatsApp + reveal on scroll
projetos.json   fonte da grade de 55 sites (o HTML já vem com os cards escritos)
assets/
  brand/        marca vetorizada + favicons          (6 arquivos)
  cases/        prints dos 3 cases, desktop e mobile (6)
  design/       peças de design gráfico              (4)
  thumbs/       prints dos sites da grade            (49)
  video/        3 filmes de marca + as capas         (6)
  vendor/       GSAP + ScrollTrigger, auto-hospedados  (2)
```

### As seções

| # | `id` | Conteúdo | Página no Canva |
|---|------|----------|-----------------|
| 1 | `#capa` | Hero: "This is not a (simple) agency marketing" | 1 |
| 2 | `#manifesto` | Texto institucional + Venn das disciplinas | 2 |
| 3 | `#design` | Design + galeria de peças | 3 |
| 4 | `#social` | Social Media + galeria de vídeo | 4 |
| 5 | `#devop` | Abertura dos cases | 5 |
| 6 | `#case-art7` | Case ART 7 Epoxy | 6 |
| 7 | `#case-duact` | Case DUACT Itapema | 7 |
| 8 | `#case-vbike` | Case V.BIKE Store | 8 |
| — | `#projetos` | Grade com os 55 sites | *só no código* |
| 9 | `#anuncios` | Anúncios | 9 |
| — | `#automacoes` | Automações & IA + a esteira | *só no código* |
| 10 | `#fechamento` | CTA final + rodapé | 10 |

`#projetos` não tem página no Canva de propósito — é grande demais para caber
numa página e muda toda vez que o Gui entrega um site novo.

**A grade se comporta diferente no celular.** Até 700px ela abre em duas
colunas com um lote de 12 cards e um botão "ver mais"; o filtro só vira
`sticky` depois que a pessoa pede o resto. Acima de 700px nada disso acontece
e os 55 aparecem de uma vez — no desktop o volume é o argumento. O lote vive
em `LOTE` no `script.js` e o botão nasce com `hidden`: sem JavaScript a grade
aparece inteira, que é o certo para o robô do Google.

**A esteira de Automações & IA.** Segunda seção sem página no Canva. O que ela
descreve é o bot do blog da Art 7 como ele roda de verdade — ver
`Projetos/Bot do blog Art 7` no cofre. Nada ali é promessa; se o bot mudar, a
seção muda junto.

Mecanicamente é um número só: `--p`, de 0 a 1, escrito pelo ScrollTrigger
conforme a rolagem. O CSS decide o que fazer com ele — na horizontal vira
largura do trilho, na vertical vira altura. **O padrão é 1**: sem JS, sem GSAP,
com o download quebrado ou com `prefers-reduced-motion`, a esteira aparece
inteira e acesa. A classe `.is-vivo` só entra depois que o GSAP pinta o
primeiro estado — é ela que autoriza apagar os nós, e é por isso que nada
pisca. Inverter essa ordem traz o piscar de volta.

**"Também rodando hoje".** Abaixo da esteira, seis cartões (`.auto`) com as
outras automações em produção: vigia das páginas (QA semanal da Art 7), blog →
Google (OneUp), LP a partir do Instagram, proposta que vira página, Cérebro da
agência e resumo da manhã. A regra é a mesma da esteira: **só entra o que roda
de verdade**. A lista foi conferida em 03/10/2026 contra o n8n, o GitHub e
`Automações/Mapa das ferramentas` no cofre. Workflow desligado ou em teste
(o RAG da Art 7, Instagram → identidade visual) fica de fora até virar rotina;
automação que for desligada sai do site. A grade é `auto-fill` com
`minmax(min(100%,300px),1fr)` — três colunas no desktop, duas no tablet, uma no
celular, sem media query. O `min()` é o que segura os 320px.

## Currículo do Gui em `/gui`

Página própria em `gui/` (cuoncient.com/gui), separada do portfólio: não usa o
`styles.css` nem o `script.js` da raiz. Lá dentro, Tailwind compilado, GSAP
(ScrollTrigger, SplitText, ScrambleText, Flip, DrawSVG), Lenis e Three.js, todos
auto-hospedados, mais os PDFs (PT e EN, 6 páginas cada), a imagem de
compartilhamento e um reel de 21,5 s feito em HyperFrames. A fonte e o passo a
passo para regerar estão em `gui/_src/` (fora do deploy), e o DNA visual
(cores, tipo, movimento, regras) está em `gui/_src/DESIGN.md`. Mesma regra dos
cases: nenhum número sem estar no cofre ou numa fonte pública.

**Capa e retrato em `/gui`.** Desde 27/10/2026 a capa não tem foto: à direita do nome fica um
globo de partículas (Three.js) com os lugares dos clientes acesos e rotas Brasil ↔ EUA (São Paulo entrou em
02/12/2026, onde ficam a FJU e outros projetos; os rótulos de SP e SC se afastam no CSS porque os pontos são vizinhos). A caixa
`.hero__globo` só reserva o lugar; o `medirCaixa()` do `hero3d.src.js` mede essa caixa e põe o globo
nela (mexeu no tamanho da caixa no CSS, o globo acompanha). Os pontos de terra vêm de
`_src/terra.js`, gerado por `_src/terra.mjs` a partir do world-atlas. A foto (a de camisa preta,
enviada pelo Gui em 27/10/2026; original em `gui/_src/foto-perfil-original.jpg`) aparece pequena
na seção **Perfil**, logo depois da capa (`gui/foto/guilherme-retrato.webp`). O avatar redondo
(`guilherme-rosto.jpg`) só aparece no PDF, junto com o QR code. Trocar a foto é refazer os dois
recortes e o `guilherme-keidi-suzuki.vcf` (o rosto vai embutido nele em base64) e regerar os PDFs;
o passo a passo está no `gui/_src/DESIGN.md`.

**Raio-X e painel ao vivo em `/gui`.** Todo elemento com `data-tec` (e `data-en-tec`) ganha uma
etiqueta com a tecnologia que o move quando o botão Raio-X da barra está ligado. Em Competências, um
painel mede a página no navegador de quem visita (fps e partículas do Three.js, ScrollTriggers do
GSAP, LCP/CLS/INP, peso da visita) e roda o axe-core sob demanda (`gui/vendor/axe.min.js`). O número
do Impeccable nesse painel é escrito à mão no template: mudou o design, rode `impeccable detect` de
novo e atualize o texto.

**Paleta de `/gui`.** Grafite e azul-aço (fundo `#101214`, texto `#e6e8ea`, dois cinzas e o acento
`ao` `#6a90b9`), pedida pelo Gui em 27/10/2026 ("cores profissionais, neutras") no lugar do azul
elétrico. Tokens no `@theme` do `gui/_src/gui.tw.css`; as cores das partículas ficam no `iniciar()`
do `hero3d.src.js` e as do reel no `:root` do `_src/reel.html`. Mudou a paleta? Mude os três, regere
reel, og e PDFs.

**Vídeo com IA em `/gui` (desde 01/12/2026).** Seção `#video`, entre Agentes e a agenda, pedida pelo Gui:
"novas experiências como agentes de IA e principalmente desenvolvimento de vídeos". Tem a mesa de montagem
(seis faixas, cursor preso à rolagem pelo ScrollTrigger, mesmo princípio da esteira da raiz: o padrão é tudo
aceso e só a classe `.is-vivo` autoriza apagar), as seis etapas, a tabela de modelos (ScrambleText) e três
cartões no formato `.sis` (série vertical, orquestrador por plano, geração local). **O título da série não aparece em lugar nenhum** (página, PDF, reel, commits): pedido do Gui em 01/12/2026, por sigilo; ela é apresentada como projeto próprio. O filtro e a contagem dos
agentes olham só `#sistemas`, por isso os cartões de vídeo não entram no "15 sistemas". Fontes dos números:
`Projetos/Serie vertical ZI.md` e `Diário/2026-11-23.md` no cofre, e o repositório público `yugksuzuki/nanda`
(`BIBLIA_VISUAL.md` e `Cenas/Cena01/Producao_Codex/README.md`). O cartão "Agentes agendados no Telegram" (Hermes)
entrou em Agentes com base em `Projetos/Hermes.md` e `Hermes/Entregas/`: se o Hermes for desligado, sai daqui.
Na raiz, o escopo de Social Media ganhou o item 05 e "Também rodando hoje" ganhou "Vídeo com IA, plano a plano".

**Orquestração em `/gui` (desde 01/12/2026).** Seção `#orquestra`, logo depois do Perfil: o diferencial que o Gui
quer destacar (fullstack pleno focado em IA e orquestração de agentes). Cinco demandas reais (cena de série, nota
fiscal, aluno do Kashi, radar do Hermes, página a partir do Instagram); cada uma é um `ol.orq__log` com `li[data-n]`
apontando para os nós `.orq__no[data-n]` da malha. O `orquestra()` do `gui.js` desenha o fio entre os centros dos nós
(stroke-dashoffset, sem plugin), revezando as demandas enquanto a seção está na tela; um clique assume o controle.
Sem JS ou com movimento reduzido, tudo fica aceso (`.is-vivo` é quem autoriza apagar). Abaixo, as "camadas da
estrutura" (agentes, skills próprias, prompts, bancos, máquinas virtuais, open source). Regra: fluxo novo só entra
quando roda em caso real. Menu: saiu "Resultados" (a seção continua na página) para caber "Orquestração".
Links conferidos em 01/12/2026 por um job do GitHub Actions (o ramo `claude/checagem-links-temp` pode ser apagado):
o que não abriu ficou sem clique (Gabriela Seleme, brazukaclub.com e cinco sites da grade da raiz).

**Ordem e foco desde 02/12/2026.** Perfil → Orquestração → Vídeo, cinema e criativos → Aplicativos → Agentes…
O Gui pediu foco em IA e criação de conteúdo (séries verticais/novelas, curtas, anúncios, reels). A seção de vídeo
abre com os quatro formatos e as ferramentas criativas. FJU: o site roda na infraestrutura da igreja (Kubernetes,
banco próprio, GitLab), sem link público por enquanto; o SUPERA é interno (sem link, tem dados pessoais); o Quiz
ficou sem link (pedido do Gui em 02/12/2026, junto com o da Couponlandia; os dois só mostram o identificador). Foccus e o domínio novo da Gabriela (gseleme.com.br) entram sem link até
publicarem.
Ainda em 02/12: Agentes de IA subiu para logo depois da Orquestração (menu: Perfil, Orquestração, Agentes de IA,
Vídeo com IA, Aplicativos, Experiência, Competências; na barra apertada os links têm 5 px de lado). Link provisório de
projeto pronto ganha o selo "link em desenvolvimento" (`.prod__dev` / `.app__dev`): Foccus, Gabriela (gabi-rho),
Kashi e Lumen. **Lumen, HQ interativa** (lumen.cuoncient.com, logo depois da Judzi): experiência de lançamento
de uma HQ da Lúmen Editora com duas missões 2D no navegador; valores da proposta não vão para a página. FJU: entrou em produção pelo checklist corporativo de go-live da TI da igreja (pentest, carga, restore,
monitoramento, rollback, GMUD); o nome interno do documento não vai para a página. Linha do tempo começa em 2023
(fullstack júnior na DUACT) e cada item diz onde foi (tipo de empresa + nome), pedido do Gui.

**Partículas em `/gui`.** O canvas `#gl` é fixo e fica atrás da página inteira
(`z-index: -1`), por isso o `body` do currículo não tem fundo (só o `html`) e as
faixas de seção são translúcidas. Fundo opaco numa seção nova esconde as
partículas ali. O desenho de cada seção mora em `SECOES`, no
`gui/_src/hero3d.src.js`.

**Subdomínio.** `suzuki.cuoncient.com` é o endereço principal do currículo
(canonical, og:url e o contato do PDF apontam para ele). O `vercel.json` da
raiz tem uma rota por host que manda `/` desse domínio para `/gui/index.html`. Precisa ser `routes`, não `rewrites`: no `rewrites` o
arquivo existente ganha, e `/` cairia no `index.html` do portfólio. O DNS já
resolve pelo curinga `*` da Vercel; o domínio precisa estar adicionado no
projeto (Settings → Domains), e o `suzuki` foi ligado em 26/10/2026. Por isso os links da página para o portfólio
são absolutos (`https://cuoncient.com/`).

**`cuoncient.com/guilhermesuzuki`.** Desde 27/10/2026 o currículo também abre nesse caminho (pedido do
Gui), por uma rota no `vercel.json` que serve o `/gui/index.html` com os mesmos cabeçalhos de
segurança. Funciona porque todo arquivo da página é chamado por caminho absoluto (`/gui/...`,
`/assets/...`): um caminho relativo novo quebraria aqui. O canonical continua em `suzuki.cuoncient.com`.

**O currículo é um app (desde 27/10/2026).** PWA (`gui/manifest.webmanifest` + `gui/sw.js`, escopo
`/gui/`, abre sem internet) e APK Android em Trusted Web Activity (`gui/app/curriculo-guilherme-keidi-suzuki.apk`,
pacote `com.cuoncient.curriculo`), oferecidos no bloco "Este currículo também é um app", no contato.
O projeto Android sai do `gui/_src/twa.mjs`; o GitHub Actions (`.github/workflows/apk-curriculo.yml`)
compila e deixa o APK sem assinatura no ramo `apk-saida`, e a assinatura usa a chave do Gui, que **não
fica no repositório**. O `/.well-known/assetlinks.json` carrega a impressão digital dessa chave: trocou a
chave, troque lá, senão o app abre com barra de endereço. Passo a passo em `gui/_src/README.md`.
Ao mexer no `sw.js`: ele nasce de `_src/sw.template.js` no `build.sh`, e o `vercel.json` o serve com
`no-cache` para a versão nova chegar.

**Sem "Cuoncient" no texto de `/gui` (desde 02/12/2026).** Pedido do Gui ao enviar o CV para uma vaga: o
currículo apresenta o trabalho como **desenvolvimento próprio**, sem citar a agência. Cargo em todo lugar (capa,
Perfil, PDF, reel, metas, manifest, vCard): "Desenvolvedor fullstack com 4 anos de experiência focado em IA". A seção
`#cuon` virou "Desenvolvimento próprio", a experiência e a linha do tempo dizem "Desenvolvimento próprio", os
cartões dizem "Projeto próprio"/"Uso próprio", e a barra mostra "Suzuki" (link para o topo, sem a marca nem o link
para o portfólio). Só os endereços `*.cuoncient.com` continuam, porque são os links reais. O fundo do reel ainda usa
o desenho da marca como forma abstrata. E-mail pessoal: **guikeidi@gmail.com** (Perfil, contato, PDF, JSON-LD,
vCard); no `/gui` o e-mail aparece por pedido dele, mesmo com a regra de só WhatsApp da raiz.

**Dois PDFs de currículo (desde 02/12/2026).** Os botões de PDF (barra, capa e contato) são um `<details class="pdfs">`
que abre duas opções: **Currículo, 2 páginas** (`cv-guilherme-keidi-suzuki.pdf` / `-en.pdf`, o CV principal para
vagas, em três partes: dados pessoais e formação, conhecimento técnico e experiência com empresa e data) e
**Currículo completo, 6 páginas** (os PDFs gerados da própria página). O CV de 2 páginas não sai da página: tem o
conteúdo próprio em `gui/_src/cv.mjs` (rode `TOOLS=/home/claude/tools node gui/_src/cv.mjs`). Mudou experiência,
cargo ou contato? Mude nos dois lugares. O início de "Desenvolvimento próprio" (2024) ainda precisa ser confirmado pelo Gui.

**Sem nome de plataforma de terceiros em `/gui`.** Pedido do Gui em 27/10/2026: nada de "Wix" na
página, no PDF ou no reel. A fase antiga é "sites em plataformas externas" e a virada, "migrei a agência
para desenvolvimento próprio". (O portfólio da raiz também não cita o nome em texto; só os
endereços dos sites antigos aparecem nos links da grade.)

## Convenções

**Tokens.** Todo valor de design mora no `:root` do `styles.css`, num bloco
comentado no topo. Mudança de cor ou tamanho é edição de uma linha lá — não
espalhe literais pelo arquivo.

O ciano de destaque é guardado como **triplo RGB** (`--glow-rgb:26,165,184`)
porque é sempre usado com alpha variável: `rgba(var(--glow-rgb),.55)`.

**`data-canva-page`.** Cada `<section>` carrega o número da página correspondente
no Canva. Não remova; se reordenar seções, renumere e atualize o `MAPPING.md`.

**A marca.** Declarada **uma vez só**, num `<symbol id="marca-cuoncient">` logo
depois do `<body>`. Nav, hero e o miolo do Venn apontam para ela com `<use>`.
Para trocar a marca, mexa só no símbolo.

O Venn era a exceção: tinha seis círculos desenhados à mão no lugar do
logotipo, parecido de longe e errado de perto. Se aparecer outro `<svg>` com
formas soltas querendo ser a marca, é bug — troque por `<use>`.

**O Venn é interativo, e o `data-venn` é a fonte da verdade.** Cada rótulo diz
em quais círculos ele cai (`t` Briefing, `b` Devop, `l` Anúncios, `r` Design), e
isso não é opinião: os quatro círculos têm raio 29% com centros em (50,29),
(50,71), (29,50) e (71,50), então a posição decide sozinha. Mexeu num `left`/
`top` de rótulo, recalcule o `data-venn`. Passar o mouse acende; clicar trava;
Esc solta. Quem não enxerga recebe a mesma informação pelo `.venn__fala`, um
`aria-live` montado a partir do próprio DOM — ele acompanha PT/EN/ES sozinho.

**Contato.** 7 links de WhatsApp com o número escrito direto no `href`, sem
JavaScript montando nada. Cada um leva uma frase diferente, e cada um leva
essa frase nos três idiomas (`data-en-href`, `data-es-href`) — são 21 `href`
ao todo, mais o do schema. Procure `wa.me/`.

**O site fala três idiomas: português, inglês e espanhol.** O português é o
que está escrito no HTML — é ele que é servido, indexado e lido pelo robô do
WhatsApp. Os outros dois vivem em atributos e entram sem recarregar a página:

| Atributo | Traduz |
|----------|--------|
| `data-en` / `data-es` | o texto (aceita `<b>`, porque a troca é de `innerHTML`) |
| `data-en-href` / `data-es-href` | o endereço — as frases do WhatsApp |
| `data-en-label` / `data-es-label` | o `aria-label` |
| `data-en-alt` / `data-es-alt` | o `alt` das fotos que fogem do padrão |

O `data-pt` (e irmãos) é criado pelo script na primeira troca e guarda o
original, então ir e voltar não perde nada. Idioma que não declare uma dessas
partes cai no português em vez de esvaziar o elemento.

Os alts das 55 miniaturas não usam atributo: seguem o padrão `Home do site X`
e três expressões regulares por idioma dão conta de todos — ver `PADROES_ALT`.

**Para entrar com um quarto idioma:** sigla em `IDIOMAS`, uma linha em
`FRASES`, outra em `TAG_HTML`, outra em `PADROES_ALT`, um botão no seletor, e
os `data-<sigla>` no HTML. O resto do `script.js` não precisa saber que ele
existe — o seletor de elementos traduzíveis nasce da própria tabela.

## Armadilhas conhecidas

**O celularzinho dos cases precisa ser filho direto de `.case__media`.** Ele é
`position:absolute` e se ancora no ancestral posicionado mais próximo. Um
`</div>` sobrando que feche o `.case__media` cedo demais faz o mockup aparecer
deslocado, longe do case. Já aconteceu uma vez.

**O quanto o celular vaza da moldura** (`right`/`bottom` negativos) precisa ser
menor que a calha do `.wrap` — 24px no geral, 16px abaixo de 620px. Passando
disso, a página inteira ganha rolagem horizontal no tablet.

**E agora ela ganha de verdade: o `body{overflow-x:hidden}` saiu.** Ele existia
para engolir a pílula do orçamento, que furava a calha no celular, e engolia
calado qualquer outro estouro junto — foi por isso que aquele bug viveu tanto
tempo sem ninguém ver. A pílula foi resolvida na origem e uma varredura de
320px a 1920px (mais menu aberto e grade expandida) não acha mais nada
transbordando. Sem o curativo, um estouro novo aparece como barra de rolagem
em vez de sumir sem aviso, e `position:sticky` volta a funcionar nos
descendentes. O brilho da capa continua contido pelo `overflow:hidden` do
próprio `.hero` — esse é intencional, o glow vaza de propósito.

**A animação de entrada não pode depender do tamanho do bloco.** O
`IntersectionObserver` com `threshold: 0.08` exigia 8% do elemento visível — a
grade de projetos, com ~17.000px numa coluna no celular, nunca chegava lá e a
seção inteira ficava com `opacity: 0`. Hoje é uma varredura no scroll presa a
`requestAnimationFrame`, sem relação com a altura. E o `opacity: 0` mora atrás
de `.js` (classe posta por um script no `<head>`): JavaScript quebrado deixa o
site visível em vez de em branco.

**`aspect-ratio` sozinho não vence o atributo `height` do `<img>`.** Nas galerias
é obrigatório `height:auto` junto, senão o card estica.

**Os mockups são medidos em `cqw`**, não em px — é o que faz o "sitezinho"
encolher junto com a moldura no celular. `100cqw` = largura da moldura.

**`backdrop-filter` num ancestral prende `position:fixed`.** Vale para
`filter`, `transform` e `will-change` também: o elemento vira bloco de contenção e
o filho fixo passa a se ancorar nele, não na janela. Foi por isso que o painel
do menu nasceu preso à altura da barra. Abaixo de 980px a barra abre mão do
desfoque (`.nav{backdrop-filter:none}`) e quem desfoca passa a ser o painel.

**`visibility` não pode entrar na `transition` de um painel que recebe foco.**
Enquanto ela interpola, o navegador ainda trata o elemento como invisível e
`focus()` não pega. O padrão certo é `visibility 0s linear .3s` no estado
fechado e `0s linear 0s` no aberto: instantânea ao abrir, espera o fade ao
fechar.

**A barra do topo é o lugar mais justo do site, e o espanhol é quem aperta.**
Ela carrega marca, sete seções, o seletor de três idiomas e a pílula do
orçamento. Em espanhol os rótulos são os mais longos ("Nosotros", "Publicidad",
"Proyectos", "Automatización") e a pílula vira "Pide tu presupuesto".

São **três regimes, e os limites saíram de medição**, não de chute — todos com
os rótulos em espanhol, que é o pior caso:

| Largura | Regime | Por quê |
|---|---|---|
| até 1099px | painel | nenhum aperto salva: em 1024 a pílula furava a calha em 64px e saía 25px da tela; em 981, furava 107px e saía 68px |
| 1100–1239px | barra apertada | `@media (min-width:1100px) and (max-width:1239px)` encolhe só a respiração entre os itens — tipografia nenhuma muda de tamanho |
| 1240px+ | barra normal | sem aperto a pílula só cabe a partir daqui |

O limite era 980/1180 e subiu em 02/10/2026, quando o sétimo item
("Automações") entrou no menu. **Mexeu no menu, nos rótulos ou no texto da
pílula? Remeça em espanhol nos três regimes** e mova o número em três lugares:
no `@media (max-width:1099px)`, na faixa apertada e no `resize` do `script.js`.

**E atenção ao método:** varredura de larguras **não pega** esse bug. A nav é
`position:fixed`, e elemento fixo não entra no `scrollWidth` do documento — a
pílula sai da tela sem gerar rolagem horizontal nenhuma. O único teste que
pega é medir a borda direita da pílula contra a borda direita do `.wrap`.

**Abaixo do limite a barra não encolhe para caber.** Ela fica só com a marca e
o botão do menu; seções, idioma e CTA vivem no painel. Se voltar a entrar coisa
na barra, a pílula fura a calha (ia até 374,3px num viewport de 375) e a
tipografia começa a ser espremida para 7–10px.

**Foto quebrada no servidor do Art 7.** `art7epoxy.com/wp-content/uploads/2026/08/1920x844.jpg`
está corrompido no servidor do cliente. Não é problema do código.

## Decisões já tomadas (não reabrir sem motivo)

- **Site em código**, não no Wix — mesmo com a conta Wix cheia de sites de cliente.
- **Figma descartado**: exigiria remontar o site lá; o conector só lê.
- **Sem framework.** Estático puro foi escolha, não limitação. A tabela de
  decisão da skill `cuoncient-web-stack` põe "portfolio" na coluna Vanilla;
  React fica para LP, dashboard e workbench.
- **GSAP é exceção consciente, e só para a esteira.** Entrou em 02/10/2026 a
  pedido do Gui. Precedente: o Eloá já é Tailwind + GSAP + esbuild, então GSAP
  sem React não é novidade na casa. Três regras que o mantêm honesto:
  **(1)** auto-hospedado em `assets/vendor/` — nada de CDN, o site não faz
  requisição externa; **(2)** baixado sob demanda, só quando a esteira chega a
  menos de duas telas (116 KB brutos, ~47 KB na rede, contra 3 KB de todo o
  resto do JS — quem sai antes não paga); **(3)** nenhuma outra seção depende
  dele. Se um dia sair, só a esteira perde o scrub e volta a aparecer inteira.
- **Repositório público** no GitHub, nome `cuoncient-portfolio`.
- **`assets/` vai para o repositório.** São 8,6 MB, maior arquivo 2,7 MB, bem
  abaixo do limite do GitHub. Não precisa de LFS. Se `assets/` voltar para o
  `.gitignore`, o site sobe sem imagem nenhuma.
- **URL duplicada:** quando um projeto tem dois endereços, usar o subdomínio do
  Wix e não o domínio próprio — se tem dois, o comprado provavelmente caiu.
- **Contato é WhatsApp**, não e-mail. Em repo público, `mailto:` vira alvo de
  scraper de spam.
- **Não invente métricas de resultado** nos cases.

## Pendências

- [x] ~~**6 prints faltando** na grade~~ — resolvido por outro caminho. CEEA,
      Azzurro Interiores, Turnflix, XPCon, Doege Home e Minimall ganharam o
      selo "fora do ar", e a miniatura que vinha do Wix foi **baixada para
      `assets/thumbs/`**. Fora o Google Fonts, o site não faz mais nenhuma
      requisição externa. Daiana Santos e Cris Cassiano saíram da grade.
      Chegando o print de verdade, é só trocar o arquivo.
- [x] ~~`og:image` relativo~~ — resolvido. Open Graph, Twitter Card e JSON-LD
      apontam para `https://cuoncient-portfolio.vercel.app`. Trocou de domínio?
      São 12 ocorrências no `index.html`.
- [ ] **Originais das peças de design.** As 4 vieram do LinkedIn recomprimidas
      (480 a 800px).
- [ ] **Confirmar a atribuição da Eduarda Zucki** em duas peças da galeria —
      foi deduzida pelo filme de marca dela, não confirmada pelo Gui.
- [ ] **Métricas dos cases.** Hoje descrevem escopo, não resultado.
