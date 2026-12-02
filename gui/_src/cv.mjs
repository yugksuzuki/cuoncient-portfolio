// CV principal (2 páginas, A4) em três partes: dados pessoais e formação, conhecimento técnico e
// experiência profissional. É o arquivo para mandar em vagas; o PDF longo (gerado da página) fica como portfólio.
// Uso: TOOLS=/home/claude/tools node gui/_src/cv.mjs   → gui/cv-guilherme-keidi-suzuki.pdf (PT) e -en.pdf (EN)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const GUI = path.resolve(AQUI, '..');
const TOOLS = process.env.TOOLS || '/home/claude/tools';
const { chromium } = await import(`${TOOLS}/node_modules/playwright-core/index.mjs`);

const b64 = (f) => fs.readFileSync(f).toString('base64');
const FONTE = b64(`${TOOLS}/node_modules/@fontsource-variable/archivo/files/archivo-latin-standard-normal.woff2`);
const FONTE_EXT = b64(`${TOOLS}/node_modules/@fontsource-variable/archivo/files/archivo-latin-ext-standard-normal.woff2`);
const FOTO = b64(path.join(GUI, 'foto/guilherme-rosto.jpg'));
// o mesmo QR code do cabeçalho da página (aponta para suzuki.cuoncient.com)
const tpl = fs.readFileSync(path.join(AQUI, 'index.template.html'), 'utf8');
const QR = tpl.match(/<figure class="print-qr"[^>]*>\s*(<svg[\s\S]*?<\/svg>)/)[1];

const T = {
  pt: {
    lang: 'pt-BR', arq: 'cv-guilherme-keidi-suzuki.pdf',
    cargo: 'Desenvolvedor fullstack com 4 anos de experiência focado em IA',
    resumo: 'Desenvolvo aplicativos, sistemas web, automações e agentes de IA, e produzo vídeo com IA, para empresas no Brasil e nos Estados Unidos.',
    portfolio: 'Portfólio completo',
    s1: 'Dados pessoais e formação', s2: 'Conhecimento técnico', s3: 'Experiência profissional',
    dados: [
      ['Idade', '26 anos (21/08/2000)'],
      ['Contato', 'WhatsApp +55 (11) 93352-8251<br>guikeidi@gmail.com'],
      ['Online', 'suzuki.cuoncient.com<br>github.com/yugksuzuki'],
      ['Formação', 'Medicina, Univali: até o 8º período (superior incompleto, matrícula trancada)<br>Ensino médio completo'],
      ['Certificação', 'AWS Certified Cloud Practitioner (em andamento)'],
      ['Idiomas', 'Português (nativo) · Inglês (fluente, TOEFL)<br>Espanhol (avançado) · Japonês (JLPT N3)'],
    ],
    tec: [
      ['Linguagens', 'JavaScript (ES6+), TypeScript, Python, PHP, SQL, HTML5, CSS3'],
      ['Front-end', 'React, Next.js, Tailwind CSS, Bootstrap, GSAP, Three.js, design responsivo'],
      ['Back-end', 'Node.js, Express, APIs REST, integração com APIs externas, autenticação JWT e OAuth'],
      ['Banco de dados', 'PostgreSQL, MySQL, MongoDB, Firebase, Supabase, Prisma ORM, pgvector'],
      ['Infraestrutura', 'Git e GitHub, Docker, Vercel, AWS, Linux, CI/CD com GitHub Actions, Postman'],
      ['IA e agentes', 'Claude (API, Claude Code, MCP), ChatGPT, Gemini, orquestração de agentes de IA, RAG (pgvector e Pinecone), n8n, Make, Zapier'],
      ['Vídeo com IA', 'Higgsfield, Seedance, Kling, Google Flow (Veo), Blender, ElevenLabs, ffmpeg, CapCut'],
      ['Marketing digital', 'Meta Ads, Google Ads, GA4, Search Console, Tag Manager, Clarity, SEO'],
      ['Competências', 'Arquitetura de sistemas, e-commerce, gateways de pagamento, modelagem de banco de dados, documentação de APIs, segurança e otimização de aplicações'],
    ],
    exp: [
      { emp: 'Desenvolvimento próprio', cargo: 'Desenvolvedor fullstack autônomo · clientes no Brasil e nos EUA', data: '2022 – atual', itens: [
        'Sites, sistemas e lojas em código próprio: vitrine B2B integrada ao Shopify, site de empresa de reparo de caminhões nos EUA, HQ interativa de uma editora e plataforma de japonês com OAuth e transcrição por API.',
        'Art 7 Epoxy (EUA, 2026): SEO local com páginas por cidade, Google Ads e Local Services Ads, blog automatizado com IA e calculadora de orçamento integrada ao HubSpot.',
        'Automações e agentes de IA em produção (n8n, Claude, Supabase): relatórios, chatbot no WhatsApp, painel de notas fiscais e base de conhecimento.',
        'Social media e Meta Ads em parceria com agência de marketing para hotelaria.',
      ] },
      { emp: 'DUACT', cargo: 'Desenvolvedor fullstack · loja de veículos elétricos, Porto Belo (SC)', data: '2023 – atual', itens: [
        'Loja virtual e catálogo de peças, com integração entre a loja e o ERP OMIE.',
        'Chatbot de representantes no WhatsApp e automação da fila de notas fiscais.',
        'Emissão de notas fiscais e atendimento a clientes.',
      ] },
      { emp: 'Força Jovem Universal', cargo: 'Desenvolvedor web e de aplicativos (voluntário)', data: '2026 – atual', itens: [
        'Reconstrução do site forcajovemuniversal.com na infraestrutura da igreja (Kubernetes, banco próprio, GitLab), aprovada no checklist corporativo de go-live: pentest, teste de carga, restore e rollback.',
        'Aplicativo de quiz ao vivo para eventos, sistema de acompanhamento de jovens e controle de patrimônio com QR Code.',
      ] },
      { emp: 'Produção audiovisual com IA', cargo: 'Projetos próprios', data: '2026 – atual', itens: [
        'Série vertical em 9:16 produzida com IA: bíblia visual, quadros-chave, animação (Higgsfield, Seedance, Kling), previsualização no Blender e som com ElevenLabs.',
        'Vídeos e criativos para anúncios renderizados por código, em 9:16 e 4:5.',
      ] },
      { emp: 'Couponlandia e Brazuka Club', cargo: 'Desenvolvedor de aplicativos · EUA', data: '2024', itens: [
        'Guia Brazuka Club Book, publicado na App Store e no Google Play, e marketplace Couponlandia, de ofertas e lojistas brasileiros no sul da Flórida.',
      ] },
    ],
  },
  en: {
    lang: 'en', arq: 'cv-guilherme-keidi-suzuki-en.pdf',
    cargo: 'Full-stack developer with 4 years of experience focused on AI',
    resumo: 'I build applications, web systems, automations and AI agents, and produce AI video, for companies in Brazil and the United States.',
    portfolio: 'Full portfolio',
    s1: 'Personal details and education', s2: 'Technical skills', s3: 'Work experience',
    dados: [
      ['Age', '26 (born August 21, 2000)'],
      ['Contact', 'WhatsApp +55 (11) 93352-8251<br>guikeidi@gmail.com'],
      ['Online', 'suzuki.cuoncient.com<br>github.com/yugksuzuki'],
      ['Education', 'Medicine, Univali: up to the 8th semester (incomplete, enrollment on hold)<br>High school diploma'],
      ['Certification', 'AWS Certified Cloud Practitioner (in progress)'],
      ['Languages', 'Portuguese (native) · English (fluent, TOEFL)<br>Spanish (advanced) · Japanese (JLPT N3)'],
    ],
    tec: [
      ['Languages', 'JavaScript (ES6+), TypeScript, Python, PHP, SQL, HTML5, CSS3'],
      ['Front end', 'React, Next.js, Tailwind CSS, Bootstrap, GSAP, Three.js, responsive design'],
      ['Back end', 'Node.js, Express, REST APIs, third-party API integration, JWT and OAuth authentication'],
      ['Databases', 'PostgreSQL, MySQL, MongoDB, Firebase, Supabase, Prisma ORM, pgvector'],
      ['Infrastructure', 'Git and GitHub, Docker, Vercel, AWS, Linux, CI/CD with GitHub Actions, Postman'],
      ['AI and agents', 'Claude (API, Claude Code, MCP), ChatGPT, Gemini, AI agent orchestration, RAG (pgvector and Pinecone), n8n, Make, Zapier'],
      ['AI video', 'Higgsfield, Seedance, Kling, Google Flow (Veo), Blender, ElevenLabs, ffmpeg, CapCut'],
      ['Digital marketing', 'Meta Ads, Google Ads, GA4, Search Console, Tag Manager, Clarity, SEO'],
      ['Skills', 'Systems architecture, e-commerce, payment gateways, database modeling, API documentation, application security and optimization'],
    ],
    exp: [
      { emp: 'Independent development', cargo: 'Freelance full-stack developer · clients in Brazil and the US', data: '2022 – present', itens: [
        'Websites, systems and stores in custom code: a B2B storefront integrated with Shopify, the site of a US truck repair company, a publisher\'s interactive comic and a Japanese-learning platform with OAuth and API transcription.',
        'Art 7 Epoxy (US, 2026): local SEO with city pages, Google Ads and Local Services Ads, an AI-automated blog and a quote calculator integrated with HubSpot.',
        'Automations and AI agents in production (n8n, Claude, Supabase): reports, a WhatsApp chatbot, an invoice dashboard and a knowledge base.',
        'Social media and Meta Ads in partnership with a hospitality marketing agency.',
      ] },
      { emp: 'DUACT', cargo: 'Full-stack developer · electric vehicle store, Porto Belo (Brazil)', data: '2023 – present', itens: [
        'Online store and parts catalog, integrated with the OMIE ERP.',
        'Sales rep chatbot on WhatsApp and automation of the invoice queue.',
        'Invoicing and customer support.',
      ] },
      { emp: 'Força Jovem Universal', cargo: 'Web and app developer (volunteer)', data: '2026 – present', itens: [
        'Rebuild of forcajovemuniversal.com on the church\'s infrastructure (Kubernetes, its own database, GitLab), approved through the corporate go-live checklist: pentest, load test, restore and rollback.',
        'Live quiz app for events, a youth follow-up system and asset tracking with QR codes.',
      ] },
      { emp: 'AI video production', cargo: 'Own projects', data: '2026 – present', itens: [
        'Vertical 9:16 series produced with AI: visual bible, keyframes, animation (Higgsfield, Seedance, Kling), previsualization in Blender and sound with ElevenLabs.',
        'Videos and ad creatives rendered from code, in 9:16 and 4:5.',
      ] },
      { emp: 'Couponlandia and Brazuka Club', cargo: 'App developer · United States', data: '2024', itens: [
        'Brazuka Club Book guide, published on the App Store and Google Play, and the Couponlandia marketplace of deals and Brazilian vendors in South Florida.',
      ] },
    ],
  },
};

const sec = (n, t) => `<h2 class="sec"><span>0${n}</span>${t}</h2>`;
const html = (c) => `<!DOCTYPE html><html lang="${c.lang}"><head><meta charset="utf-8"><title>Guilherme Keidi Suzuki</title><style>
@font-face{font-family:Archivo;font-weight:100 900;src:url(data:font/woff2;base64,${FONTE}) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD;}
@font-face{font-family:Archivo;font-weight:100 900;src:url(data:font/woff2;base64,${FONTE_EXT}) format('woff2');unicode-range:U+0100-02AF,U+0304,U+0308,U+0329,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF;}
@page{size:A4;margin:14mm 15mm 13mm}
*{box-sizing:border-box;margin:0;padding:0}
:root{--tinta:#14171a;--sub:#3b4249;--fraco:#6b737b;--regra:#d5dade;--acento:#3f6b97;--fundo:#f1f4f6}
body{font-family:Archivo,system-ui,sans-serif;color:var(--tinta);font-size:9.6pt;line-height:1.42;-webkit-print-color-adjust:exact;print-color-adjust:exact}
header{display:grid;grid-template-columns:23mm 1fr auto;gap:5mm;align-items:center;padding-bottom:4.5mm;border-bottom:1.4pt solid var(--tinta)}
.foto{width:23mm;height:23mm;border-radius:50%;object-fit:cover}
h1{font-size:23pt;line-height:1;letter-spacing:-.01em;font-weight:700}
.cargo{margin-top:1.6mm;font-size:11pt;font-weight:600;color:var(--acento)}
.resumo{margin-top:1.4mm;color:var(--sub);max-width:118mm}
.qr{text-align:center;font-size:7pt;color:var(--fraco);line-height:1.25}
.qr svg{width:19mm;height:19mm;display:block;margin:0 auto 1mm}
.sec{display:flex;align-items:baseline;gap:2.6mm;margin:6mm 0 2.8mm;font-size:11.5pt;font-weight:700;text-transform:uppercase;letter-spacing:.06em;break-after:avoid}
.sec span{color:var(--acento);font-size:9pt;letter-spacing:.02em}
.sec::after{content:"";flex:1;border-bottom:.6pt solid var(--regra);transform:translateY(-1mm)}
.dados{display:grid;grid-template-columns:.9fr 1.1fr;grid-template-rows:repeat(3,auto);grid-auto-flow:column;gap:2.4mm 8mm;background:var(--fundo);padding:3.6mm 4.2mm;border-radius:2mm}
.dados div{display:grid;grid-template-columns:19mm 1fr;gap:2mm}
.dados div:nth-child(n+4){grid-template-columns:22mm 1fr}
dt{font-weight:600;color:var(--sub)}
.tec{display:grid;grid-template-columns:31mm 1fr;row-gap:1.5mm;column-gap:3mm}
.tec dt{color:var(--tinta)}
.tec dd{color:var(--sub)}
.job{break-inside:avoid;padding:0 0 3.2mm;margin-bottom:3.2mm;border-bottom:.6pt solid var(--regra)}
.job:last-child{border-bottom:0}
.job__top{display:flex;justify-content:space-between;align-items:baseline;gap:4mm}
.job h3{font-size:11pt;font-weight:700}
.job .data{font-weight:600;color:var(--acento);white-space:nowrap;font-variant-numeric:tabular-nums}
.job .papel{color:var(--fraco);margin:.4mm 0 1.4mm}
.job ul{padding-left:4mm}
.job li{margin:.7mm 0;color:var(--sub)}
.job li::marker{color:var(--acento)}
</style></head><body>
<header>
  <img class="foto" src="data:image/jpeg;base64,${FOTO}" alt="">
  <div><h1>Guilherme Keidi Suzuki</h1><p class="cargo">${c.cargo}</p><p class="resumo">${c.resumo}</p></div>
  <div class="qr">${QR}${c.portfolio}<br>suzuki.cuoncient.com</div>
</header>
${sec(1, c.s1)}
<dl class="dados">${c.dados.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
${sec(2, c.s2)}
<dl class="tec">${c.tec.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>
${sec(3, c.s3)}
${c.exp.map((e) => `<section class="job"><div class="job__top"><h3>${e.emp}</h3><span class="data">${e.data}</span></div><p class="papel">${e.cargo}</p><ul>${e.itens.map((i) => `<li>${i}</li>`).join('')}</ul></section>`).join('\n')}
</body></html>`;

const nav = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome' });
for (const c of Object.values(T)) {
  const p = await nav.newPage();
  await p.setContent(html(c), { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: path.join(GUI, c.arq), format: 'A4', printBackground: true, preferCSSPageSize: true });
  console.log('ok', c.arq);
}
await nav.close();
