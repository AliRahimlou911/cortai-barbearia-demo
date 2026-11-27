const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const view = $('#view');

const state = {
  services: new Set(['combo']),
  barber: null,
  day: 0,
  slot: null,
  pay: 'pix',
  amount: 'full',
  step: 1,
};

const DOW = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const MONTHS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const base = new Date(2026, 10, 26);
const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(base); d.setDate(base.getDate() + i); return d; });

const stars = (n = 5) => Array.from({ length: n }, () => ic('star', 'sm')).join('');
const stars5 = `<span class="star">${stars()}</span>`;

/* ---------------- shared chrome ---------------- */
function nav(active = '') {
  return `
  <header class="nav" id="nav">
    <div class="wrap">
      <a href="#/" class="logo"><span class="logo-mark">${ic('scissors')}</span><b>Cort<i>aí</i></b></a>
      <nav class="nav-links">
        <a href="#/" class="${active === 'home' ? 'on' : ''}">Início</a>
        <a href="#/barbearia/vintage" class="${active === 'shops' ? 'on' : ''}">Barbearias</a>
        <a href="#/" data-goto="como">Como funciona</a>
        <a href="#/painel">Para barbearias</a>
        <a href="#/" data-goto="planos">Planos</a>
      </nav>
      <div class="nav-right">
        <button class="iconbtn" style="background:transparent;border-color:transparent">${ic('bell')}</button>
        <img class="avatar" src="${U(IMG.p5, 120, 120)}" alt="">
        <a href="#/barbearia/vintage" class="btn btn-gold">${ic('cal', 'sm')} Agendar agora</a>
      </div>
    </div>
  </header>`;
}

function footer() {
  return `
  <footer>
    <div class="wrap">
      <div class="cols">
        <div>
          <a class="logo"><span class="logo-mark">${ic('scissors')}</span><b>Cort<i>aí</i></b></a>
          <p style="margin-top:16px;max-width:320px;line-height:1.7">A plataforma de agendamento com pagamento antecipado feita para barbearias que valorizam o tempo do cliente.</p>
        </div>
        <div><h5>Clientes</h5><ul><li>Encontrar barbearias</li><li>Meus agendamentos</li><li>Vale-presente</li><li>Aplicativo</li></ul></div>
        <div><h5>Barbearias</h5><ul><li>Painel de gestão</li><li>Planos</li><li>Pagamentos e repasses</li><li>Central de ajuda</li></ul></div>
        <div><h5>Cortaí</h5><ul><li>Sobre nós</li><li>Termos de uso</li><li>Privacidade</li><li>Política de cancelamento</li></ul></div>
      </div>
      <div class="bottom">
        <span>© 2026 Cortaí. Todos os direitos reservados.</span>
        <div class="paylogos"><span>PIX</span><span>VISA</span><span>MASTERCARD</span><span>ELO</span><span>APPLE PAY</span></div>
      </div>
    </div>
  </footer>`;
}

/* ---------------- home ---------------- */
function home() {
  const s0 = SHOPS[0];
  return `${nav('home')}
  <section class="hero">
    <video src="${VIDEO.hero}" autoplay muted loop playsinline></video>
    <div class="wrap">
      <div>
        <span class="eyebrow reveal"><span class="dot"></span> 2.418 horários livres hoje perto de você</span>
        <h1 class="serif reveal d1">Seu horário garantido.<br><em>Sem fila,</em> sem espera.</h1>
        <p class="lead reveal d2">Encontre a barbearia ideal, escolha o profissional, reserve o horário e pague antecipado com Pix ou cartão. Você chega e senta na cadeira.</p>
        <div class="search reveal d3">
          <div class="f">${ic('scissors', 'gold')}<div><label>Serviço</label><div class="v">Corte + barba</div></div></div>
          <div class="f">${ic('pin', 'gold')}<div><label>Onde</label><div class="v">Pinheiros, São Paulo</div></div></div>
          <div class="f">${ic('cal', 'gold')}<div><label>Quando</label><div class="v">Hoje, após 14h</div></div></div>
          <a href="#/barbearia/vintage" class="btn btn-gold">${ic('search', 'sm')} Buscar</a>
        </div>
        <div class="trust reveal d4">
          <div class="avatars"><img src="${U(IMG.p1, 100, 100)}"><img src="${U(IMG.p2, 100, 100)}"><img src="${U(IMG.p4, 100, 100)}"><img src="${U(IMG.p5, 100, 100)}"></div>
          <div><b>4,9/5</b>48 mil avaliações</div>
          <div><b>1.200+</b>barbearias parceiras</div>
          <div><b>-82%</b>de faltas no horário</div>
        </div>
      </div>
      <div class="hero-card reveal r d3">
        <div class="top">
          <img src="${U(s0.img, 200, 200)}">
          <div><h4>${s0.name}</h4><div class="sub">${s0.area}</div></div>
          <span class="pill gold" style="margin-left:auto">${ic('star', 'sm')} 4,9</span>
        </div>
        <div class="row"><span class="muted">Serviço</span><b>Combo corte + barba</b></div>
        <div class="row"><span class="muted">Profissional</span><b>Rafael Souza</b></div>
        <div class="row" style="display:block"><div class="muted" style="margin-bottom:12px">Próximos horários hoje</div>
          <div class="slots"><span class="slot">14:30</span><span class="slot on">15:15</span><span class="slot">16:00</span><span class="slot">17:45</span></div>
        </div>
        <div class="toast-mini"><span class="ic">${ic('check', 'sm')}</span><div><b>Pagamento via Pix aprovado</b><div class="muted" style="font-size:12.5px;margin-top:2px">R$ 85,00 · horário reservado às 15:15</div></div></div>
      </div>
    </div>
    <div class="scroll-hint">Role<span></span></div>
  </section>

  <section class="stats">
    <div class="wrap">
      <div class="stat reveal"><b data-count="1200">0</b><span>barbearias usando o Cortaí</span></div>
      <div class="stat reveal d1"><b><span data-count="380">0</span><small> mil</small></b><span>agendamentos por mês</span></div>
      <div class="stat reveal d2"><b><span data-count="82">0</span><small>%</small></b><span>menos faltas com pagamento antecipado</span></div>
      <div class="stat reveal d3"><b><span data-count="15">0</span><small> seg</small></b><span>para reservar e pagar um horário</span></div>
    </div>
  </section>

  <section class="sec">
    <div class="wrap">
      <div class="sec-head">
        <div><span class="kicker reveal">Em destaque</span><h2 class="serif reveal d1">Barbearias mais bem<br>avaliadas da semana</h2></div>
        <p class="reveal d2">Avaliações reais de clientes que pagaram e compareceram. Horários atualizados em tempo real.</p>
      </div>
      <div class="shops">
        ${SHOPS.map((s, i) => `
        <a href="#/barbearia/${s.slug}" class="shop reveal d${i % 3}">
          <div class="ph"><img src="${U(s.img, 800, 520)}"><span class="pill">${s.tag}</span><span class="fav">${ic('heart', 'sm')}</span></div>
          <div class="bd">
            <h3>${s.name}</h3>
            <div class="meta"><span>${s.area}</span><span class="star">${ic('star', 'sm')} ${String(s.rating).replace('.', ',')} <span class="muted" style="font-weight:400">(${s.reviews})</span></span></div>
            <div class="slots">${s.slots.map(t => `<span class="slot">${t}</span>`).join('')}<span class="slot" style="border-style:dashed">+ horários</span></div>
            <div class="foot"><span class="muted">A partir de <b style="color:var(--text)">${brl(s.from)}</b></span><span class="gold" style="display:flex;gap:6px;align-items:center;font-weight:600">Reservar ${ic('arrow', 'sm')}</span></div>
          </div>
        </a>`).join('')}
      </div>
    </div>
  </section>

  <section class="sec" id="como" style="background:var(--bg2);border-top:1px solid var(--line);border-bottom:1px solid var(--line)">
    <div class="wrap">
      <div class="sec-head" style="justify-content:center;text-align:center">
        <div><span class="kicker reveal">Como funciona</span><h2 class="serif reveal d1">Do celular para a cadeira<br>em 4 passos</h2></div>
      </div>
      <div class="steps reveal">
        <span class="bar"></span>
        <div class="step"><div class="num">${ic('search', 'lg')}</div><h4>Encontre</h4><p>Busque por bairro, serviço ou profissional e compare preços e avaliações.</p></div>
        <div class="step"><div class="num">${ic('cal', 'lg')}</div><h4>Escolha o horário</h4><p>Veja a agenda real do barbeiro e reserve o horário que for melhor para você.</p></div>
        <div class="step"><div class="num">${ic('pix', 'lg')}</div><h4>Pague antecipado</h4><p>Pix, cartão de crédito ou sinal de 50%. Confirmação instantânea e segura.</p></div>
        <div class="step"><div class="num">${ic('scissors', 'lg')}</div><h4>Chegue e sente</h4><p>Receba lembretes automáticos. Sem fila, sem espera, sem surpresa no caixa.</p></div>
      </div>
    </div>
  </section>

  <section class="sec">
    <div class="wrap">
      <div class="sec-head">
        <div><span class="kicker reveal">Serviços</span><h2 class="serif reveal d1">O que você quer fazer hoje?</h2></div>
        <a href="#/barbearia/vintage" class="btn btn-ghost reveal d2">Ver todos ${ic('arrow', 'sm')}</a>
      </div>
      <div class="cats">
        ${[['Corte', 'cutTop', '312 barbearias'], ['Barba', 'shave', '287 barbearias'], ['Degradê', 'fade', '254 barbearias'], ['Navalhado', 'razorLine', '198 barbearias'], ['Infantil', 'kid', '143 barbearias'], ['Pigmentação', 'beardBrush', '121 barbearias']]
      .map(([n, k, c], i) => `<a href="#/barbearia/vintage" class="cat reveal z d${i % 6}"><img src="${U(IMG[k], 500, 700)}"><div><b>${n}</b><span>${c}</span></div></a>`).join('')}
      </div>
    </div>
  </section>

  <section class="owners sec">
    <video class="bgv" src="${VIDEO.chairs}" autoplay muted loop playsinline></video>
    <div class="wrap">
      <div class="txt">
        <span class="kicker reveal">Para donos de barbearia</span>
        <h2 class="serif h2 reveal d1">Receba antes do corte.<br>Diga adeus às faltas.</h2>
        <p class="reveal d2">Agenda online 24h, cobrança antecipada com Pix e cartão, repasse automático para cada barbeiro e relatórios de faturamento em tempo real.</p>
        <ul class="checks">
          <li class="reveal d2"><span class="ck">${ic('check', 'sm')}</span>Pagamento integral ou sinal configurável por serviço</li>
          <li class="reveal d3"><span class="ck">${ic('check', 'sm')}</span>Política de cancelamento e reembolso automática</li>
          <li class="reveal d4"><span class="ck">${ic('check', 'sm')}</span>Comissões e split de pagamento por profissional</li>
          <li class="reveal d5"><span class="ck">${ic('check', 'sm')}</span>Lembretes automáticos por notificação e e-mail</li>
        </ul>
        <div class="reveal d5" style="display:flex;gap:14px"><a href="#/painel" class="btn btn-gold">Conhecer o painel ${ic('arrow', 'sm')}</a><a class="btn btn-ghost">Ver planos</a></div>
      </div>
    </div>
  </section>

  <section class="sec">
    <div class="wrap">
      <div class="sec-head"><div><span class="kicker reveal">Depoimentos</span><h2 class="serif reveal d1">Quem agenda, volta</h2></div></div>
      <div class="reviews">
        ${REVIEWS.map((r, i) => `<div class="review reveal d${i + 1}">${stars5}<p>“${r.text}”</p><div class="who"><img src="${U(r.img, 100, 100)}"><div><b>${r.name}</b><div class="muted" style="font-size:13px">Cliente verificado · ${r.when}</div></div></div></div>`).join('')}
      </div>
    </div>
  </section>

  <section class="sec" id="planos" style="padding-top:40px">
    <div class="wrap">
      <div class="sec-head" style="justify-content:center;text-align:center"><div><span class="kicker reveal">Planos para barbearias</span><h2 class="serif reveal d1">Simples, sem fidelidade</h2></div></div>
      <div class="plans">
        <div class="plan reveal d1"><h4>Essencial</h4><div class="price">R$ 49<small> /mês</small></div><span class="muted">Para barbeiros autônomos</span>
          <ul><li>${ic('check', 'sm')}1 profissional</li><li>${ic('check', 'sm')}Agenda online ilimitada</li><li>${ic('check', 'sm')}Pagamento via Pix</li><li>${ic('check', 'sm')}Lembretes automáticos</li></ul><a class="btn btn-ghost btn-block">Começar grátis</a></div>
        <div class="plan hot reveal d2"><h4>Profissional <span class="pill gold">Mais escolhido</span></h4><div class="price">R$ 129<small> /mês</small></div><span class="muted">Para barbearias em crescimento</span>
          <ul><li>${ic('check', 'sm')}Até 8 profissionais</li><li>${ic('check', 'sm')}Pix + cartão + sinal</li><li>${ic('check', 'sm')}Split e comissões automáticas</li><li>${ic('check', 'sm')}Relatórios financeiros</li><li>${ic('check', 'sm')}Aplicativo com a sua marca</li></ul><a class="btn btn-gold btn-block">Testar 14 dias grátis</a></div>
        <div class="plan reveal d3"><h4>Rede</h4><div class="price">R$ 349<small> /mês</small></div><span class="muted">Para redes e franquias</span>
          <ul><li>${ic('check', 'sm')}Unidades ilimitadas</li><li>${ic('check', 'sm')}Painel consolidado</li><li>${ic('check', 'sm')}Programa de fidelidade</li><li>${ic('check', 'sm')}API e integrações</li></ul><a class="btn btn-ghost btn-block">Falar com vendas</a></div>
      </div>
    </div>
  </section>

  <section class="cta wrap">
    <div class="box reveal z">
      <div><h2 class="serif">Seu próximo corte<br>a 15 segundos daqui.</h2><p>Baixe o app ou agende direto pelo site. Grátis para clientes.</p></div>
      <div class="acts"><a href="#/barbearia/vintage" class="btn btn-dark">${ic('cal', 'sm')} Agendar agora</a><a class="btn btn-dark" style="background:rgba(0,0,0,.12);color:#1b1408">${ic('phone', 'sm')} Baixar o app</a></div>
    </div>
  </section>
  ${footer()}`;
}

/* ---------------- shop page ---------------- */
function mapSvg() {
  return `<svg viewBox="0 0 400 180" preserveAspectRatio="xMidYMid slice">
    <rect width="400" height="180" fill="#1b1b20"/>
    <g stroke="#2a2a31" stroke-width="10" fill="none"><path d="M-10 60 H420"/><path d="M-10 130 H420"/><path d="M80 -10 V200"/><path d="M230 -10 V200"/><path d="M330 -10 L250 200"/></g>
    <g stroke="#24242a" stroke-width="4" fill="none"><path d="M-10 95 H420"/><path d="M150 -10 V200"/><path d="M290 -10 V200"/></g>
    <rect x="160" y="70" width="60" height="50" rx="6" fill="#23302a"/>
    <circle cx="200" cy="90" r="26" fill="rgba(212,163,92,.18)"/><circle cx="200" cy="90" r="10" fill="#d4a35c" stroke="#0d0d0f" stroke-width="4"/>
  </svg>`;
}

function shop(slug) {
  const s = SHOPS.find(x => x.slug === slug) || SHOPS[0];
  return `${nav('shops')}
  <div class="shop-page wrap">
    <div class="crumbs">Início ${ic('chev', 'sm')} São Paulo ${ic('chev', 'sm')} Pinheiros ${ic('chev', 'sm')} <span style="color:var(--text)">${s.name}</span></div>
    <div class="shop-title">
      <div>
        <h1 class="serif">${s.name}</h1>
        <div class="meta"><span class="star">${ic('star', 'sm')} ${String(s.rating).replace('.', ',')}</span><span>${s.reviews} avaliações</span><span>·</span><span style="display:flex;gap:6px;align-items:center">${ic('pin', 'sm')} ${s.area}</span><span class="pill green">Aberto agora · até 21h</span></div>
      </div>
      <div style="display:flex;gap:10px"><button class="btn btn-ghost">${ic('share', 'sm')} Compartilhar</button><button class="btn btn-ghost">${ic('heart', 'sm')} Salvar</button></div>
    </div>
    <div class="gallery reveal z">
      <div><img src="${U(s.img, 1200, 800)}"></div>
      <div><img src="${U(IMG.chair, 600, 460)}"></div>
      <div><img src="${U(IMG.tools, 600, 460)}"></div>
      <div><img src="${U(IMG.shave, 600, 460)}"></div>
      <div><img src="${U(IMG.razorLine, 600, 460)}"></div>
    </div>
    <div class="shop-body">
      <div>
        <div class="tabs"><button class="on">Serviços</button><button>Profissionais</button><button>Avaliações</button><button>Sobre</button></div>
        <div class="svc-list">
          ${SERVICES.map((v, i) => `
          <div class="svc reveal d${i % 4} ${state.services.has(v.id) ? 'on' : ''}" data-svc="${v.id}">
            <img src="${U(v.img, 200, 200)}">
            <div><h4>${v.name} ${v.badge ? `<span class="pill gold">${v.badge}</span>` : ''}</h4><p>${v.desc}</p></div>
            <div class="dur">${ic('clock', 'sm')} ${v.min} min</div>
            <div style="display:flex;align-items:center;gap:18px"><span class="pr">${brl(v.price)}</span><button class="add">${ic(state.services.has(v.id) ? 'check' : 'plus', 'sm')}</button></div>
          </div>`).join('')}
        </div>
        <h3 class="serif h3" style="margin-top:60px">Nossa equipe</h3>
        <div class="team" style="margin-top:0">
          ${BARBERS.map((b, i) => `<div class="member reveal d${i}"><img src="${U(b.img, 200, 200)}"><b>${b.name}</b><span>${b.role}</span><div class="star" style="justify-content:center;margin-top:8px;font-size:13px">${ic('star', 'sm')} ${String(b.rating).replace('.', ',')}</div></div>`).join('')}
        </div>
        <h3 class="serif h3" style="margin-top:60px">Avaliações</h3>
        <div class="reviews" style="grid-template-columns:1fr 1fr">
          ${REVIEWS.slice(0, 2).map(r => `<div class="review reveal">${stars5}<p>“${r.text}”</p><div class="who"><img src="${U(r.img, 100, 100)}"><div><b>${r.name}</b><div class="muted" style="font-size:13px">${r.when}</div></div></div></div>`).join('')}
        </div>
      </div>
      <div class="side">
        <div class="panel" id="sumPanel">${summary(false)}</div>
        <div class="panel" style="margin-top:16px">
          <div style="display:flex;justify-content:space-between;font-size:14px"><b>Localização</b><span class="muted">${s.dist}</span></div>
          <div class="map">${mapSvg()}</div>
          <div style="display:grid;gap:10px;margin-top:16px;font-size:13.5px" class="muted">
            <div style="display:flex;gap:10px">${ic('clock', 'sm')} Seg a Sáb · 09h às 21h</div>
            <div style="display:flex;gap:10px">${ic('wifi', 'sm')} Wi-Fi, café e cerveja artesanal</div>
          </div>
        </div>
      </div>
    </div>
  </div>
  ${footer()}`;
}

function picked() { return SERVICES.filter(s => state.services.has(s.id)); }
function total() { return picked().reduce((a, s) => a + s.price, 0); }
function minutes() { return picked().reduce((a, s) => a + s.min, 0); }

function summary(inBooking) {
  const p = picked();
  const b = BARBERS.find(x => x.id === state.barber);
  const d = days[state.day];
  const t = total();
  const due = state.amount === 'half' ? t / 2 : t;
  return `
    <h3>Resumo do agendamento</h3>
    <div class="muted" style="font-size:13.5px">Barbearia Vintage Club · Pinheiros</div>
    ${p.length ? `<div style="margin-top:14px">${p.map(s => `<div class="sum-row"><span>${s.name}<div class="muted" style="font-size:12.5px;margin-top:3px">${s.min} min</div></span><b>${brl(s.price)}</b></div>`).join('')}</div>` : '<div class="empty">Selecione ao menos um serviço</div>'}
    ${inBooking ? `
      <div class="sum-row"><span class="muted">Profissional</span><b>${b ? b.name : '—'}</b></div>
      <div class="sum-row"><span class="muted">Data</span><b>${state.slot ? `${DOW[d.getDay()]}, ${d.getDate()} de ${MONTHS[d.getMonth()]}` : '—'}</b></div>
      <div class="sum-row"><span class="muted">Horário</span><b>${state.slot ? `${state.slot} · ${minutes()} min` : '—'}</b></div>` : ''}
    <div class="sum-total"><span class="muted">${state.amount === 'half' && inBooking ? 'Sinal (50%) a pagar agora' : 'Total a pagar agora'}</span><b>${brl(due)}</b></div>
    ${inBooking ? '' : `<a href="#/agendar" class="btn btn-gold btn-block" id="goBook" ${p.length ? '' : 'disabled'}>Continuar ${ic('arrow', 'sm')}</a>`}
    <div class="secure">${ic('shield', 'sm')} Pagamento seguro · cancelamento grátis até 2h antes</div>`;
}

/* ---------------- booking ---------------- */
const STEPS = ['Serviços', 'Profissional', 'Data e hora', 'Pagamento'];
function stepper() {
  return `<div class="stepper">${STEPS.map((n, i) => {
    const k = i + 1;
    const cls = k < state.step ? 'done' : k === state.step ? 'on' : '';
    return `${i ? `<div class="stp-line ${k <= state.step ? 'done' : ''}"></div>` : ''}<div class="stp ${cls}"><i>${k < state.step ? ic('check', 'sm') : k}</i>${n}</div>`;
  }).join('')}</div>`;
}

function qrSvg() {
  const N = 33; let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  let r = '';
  const finder = (x, y) => (x >= 0 && x < 7 && y >= 0 && y < 7);
  const inF = (x, y) => finder(x, y) || finder(x - (N - 7), y) || finder(x, y - (N - 7));
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    if (inF(x, y) || (x < 8 && y < 8) || (x > N - 9 && y < 8) || (x < 8 && y > N - 9)) continue;
    if (x > 13 && x < 19 && y > 13 && y < 19) continue;
    if (rnd() > .52) r += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
  }
  const F = (x, y) => `<rect x="${x}" y="${y}" width="7" height="7" fill="#111"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3" fill="#111"/>`;
  return `<svg viewBox="0 0 ${N} ${N}" shape-rendering="crispEdges"><g fill="#111">${r}</g>${F(0, 0)}${F(N - 7, 0)}${F(0, N - 7)}
    <rect x="14" y="14" width="5" height="5" rx="1" fill="#d4a35c"/><path d="M16.5 15.2l1.3 1.3-1.3 1.3-1.3-1.3z" fill="#fff"/></svg>`;
}

function stageHtml() {
  if (state.step === 1) return `
    <h2 class="serif h3" style="font-size:32px">Quais serviços você quer?</h2>
    <div class="svc-list">${SERVICES.slice(0, 6).map(v => `
      <div class="svc ${state.services.has(v.id) ? 'on' : ''}" data-svc="${v.id}">
        <img src="${U(v.img, 200, 200)}"><div><h4>${v.name}</h4><p>${v.desc}</p></div>
        <div class="dur">${ic('clock', 'sm')} ${v.min} min</div>
        <div style="display:flex;align-items:center;gap:18px"><span class="pr">${brl(v.price)}</span><button class="add">${ic(state.services.has(v.id) ? 'check' : 'plus', 'sm')}</button></div>
      </div>`).join('')}</div>`;
  if (state.step === 2) return `
    <h2 class="serif h3" style="font-size:32px">Escolha o profissional</h2>
    <div class="barbers">
      ${BARBERS.map(b => `<button class="bcard ${state.barber === b.id ? 'on' : ''}" data-barber="${b.id}"><img src="${U(b.img, 200, 200)}"><div><b>${b.name}</b><span>${b.role} · ${b.years} anos</span><div class="star" style="font-size:13px;margin-top:6px">${ic('star', 'sm')} ${String(b.rating).replace('.', ',')}</div></div><span class="rad">${ic('check', 'sm')}</span></button>`).join('')}
      <button class="bcard ${state.barber === 'any' ? 'on' : ''}" data-barber="any" style="grid-column:span 2"><div style="width:72px;height:72px;border-radius:50%;display:grid;place-items:center;background:rgba(212,163,92,.12);color:var(--gold)">${ic('bolt', 'lg')}</div><div><b>Primeiro disponível</b><span>Mostra mais horários livres hoje</span></div><span class="rad">${ic('check', 'sm')}</span></button>
    </div>`;
  if (state.step === 3) {
    const taken = { 0: ['09:00', '09:45', '10:30', '13:00', '14:30', '18:15'], 1: ['10:30', '16:00'], 2: [] };
    const tk = taken[state.day] || ['11:15'];
    const P = [['Manhã', 'sun', ['09:00', '09:45', '10:30', '11:15']], ['Tarde', 'sun', ['13:00', '13:45', '14:30', '15:15', '16:00', '16:45', '17:30']], ['Noite', 'moon', ['18:15', '19:00', '19:45', '20:30']]];
    return `
    <h2 class="serif h3" style="font-size:32px">Quando fica melhor?</h2>
    <div class="days">${days.map((d, i) => `<button class="day ${i === state.day ? 'on' : ''} ${d.getDay() === 0 ? 'off' : ''}" data-day="${i}"><small>${i === 0 ? 'Hoje' : DOW[d.getDay()]}</small><b>${d.getDate()}</b></button>`).join('')}</div>
    ${P.map(([n, icn, ts]) => `<div class="period"><h5>${ic(icn, 'sm')} ${n}</h5><div class="slots">${ts.map(t => `<button class="slot ${tk.includes(t) ? 'off' : ''} ${state.slot === t ? 'on' : ''}" data-slot="${t}">${t}</button>`).join('')}</div></div>`).join('')}
    <div class="policy">${ic('info')}<div>Horários exibidos para <b>${(BARBERS.find(b => b.id === state.barber) || { name: 'qualquer profissional' }).name}</b> considerando a duração total de <b>${minutes()} min</b>. A agenda é sincronizada em tempo real com a barbearia.</div></div>`;
  }
  if (state.step === 4) {
    const t = total();
    return `
    <h2 class="serif h3" style="font-size:32px">Pagamento antecipado</h2>
    <div class="amount-opts">
      <button class="ptab ${state.amount === 'full' ? 'on' : ''}" data-amount="full">${ic('wallet', 'gold')}<div><b>Pagar total · ${brl(t)}</b><span>Nada a pagar na barbearia</span></div></button>
      <button class="ptab ${state.amount === 'half' ? 'on' : ''}" data-amount="half">${ic('ticket', 'gold')}<div><b>Sinal de 50% · ${brl(t / 2)}</b><span>Restante pago no local</span></div></button>
    </div>
    <div class="paytabs">
      <button class="ptab ${state.pay === 'pix' ? 'on' : ''}" data-pay="pix">${ic('pix', 'gold')}<div><b>Pix</b><span>Aprovação imediata</span></div></button>
      <button class="ptab ${state.pay === 'card' ? 'on' : ''}" data-pay="card">${ic('card', 'gold')}<div><b>Cartão de crédito</b><span>Em até 3x sem juros</span></div></button>
      <button class="ptab ${state.pay === 'wallet' ? 'on' : ''}" data-pay="wallet">${ic('wallet', 'gold')}<div><b>Carteira Cortaí</b><span>Saldo: R$ 12,40</span></div></button>
    </div>
    ${state.pay === 'pix' ? `
    <div class="pix">
      <div class="qr">${qrSvg()}<span class="scan"></span></div>
      <div>
        <h3 style="font-size:22px">Escaneie o QR Code no app do seu banco</h3>
        <p class="muted" style="margin-top:10px;line-height:1.6">Ou copie o código Pix abaixo. A reserva fica bloqueada para você enquanto o tempo não acabar.</p>
        <div class="copy"><code>00020126580014br.gov.bcb.pix0136cortai-vintage-club-7f3a9c52040000530398654${(state.amount === 'half' ? t / 2 : t).toFixed(2)}5802BR</code><button class="btn btn-ghost" style="height:46px">${ic('copy', 'sm')} Copiar</button></div>
        <div class="timer">${ic('clock', 'sm')} Expira em <span id="pixTimer">09:58</span></div>
        <div class="waiting" id="pixWait"><span class="spinner"></span> Aguardando confirmação do pagamento…</div>
      </div>
    </div>` : `
    <div class="pix" style="grid-template-columns:1fr 1fr">
      <div style="aspect-ratio:1.586;border-radius:18px;padding:24px;background:linear-gradient(135deg,#2b2b33,#121216);border:1px solid var(--line2);display:flex;flex-direction:column;justify-content:space-between">
        <div style="display:flex;justify-content:space-between">${ic('wifi')}<b style="font-style:italic">VISA</b></div>
        <div style="font-size:20px;letter-spacing:.12em">4532 •••• •••• 7810</div>
        <div style="display:flex;justify-content:space-between;font-size:13px" class="muted"><span>GUSTAVO M</span><span>08/29</span></div>
      </div>
      <div style="display:grid;gap:12px">
        ${['Número do cartão|4532 1188 0423 7810', 'Nome impresso|GUSTAVO M', 'Validade · CVV|08/29 · •••', 'Parcelas|1x de ' + brl(t) + ' sem juros'].map(x => { const [l, v] = x.split('|'); return `<div style="padding:12px 14px;border-radius:12px;background:#0f0f12;border:1px solid var(--line)"><div class="muted" style="font-size:11.5px">${l}</div><div style="margin-top:3px">${v}</div></div>`; }).join('')}
      </div>
    </div>`}
    <div class="policy">${ic('shield')}<div><b>Política de cancelamento:</b> cancelamento ou remarcação gratuitos até 2 horas antes. Após esse prazo, o valor pago fica como crédito na barbearia. Em caso de falta, o sinal não é devolvido.</div></div>`;
  }
}

function booking() {
  return `${nav('shops')}
  <div class="book-page wrap">
    <div class="crumbs"><a href="#/barbearia/vintage" style="display:flex;gap:8px;align-items:center">${ic('left', 'sm')} Voltar para Barbearia Vintage Club</a></div>
    ${stepper()}
    <div class="book-grid">
      <div class="stage" id="stage">${stageHtml()}</div>
      <div class="side">
        <div class="panel">${summary(true)}
          <button class="btn btn-gold btn-block" id="next" style="margin-top:6px">${state.step === 4 ? `${ic('shield', 'sm')} Pagar ${brl(state.amount === 'half' ? total() / 2 : total())}` : `Continuar ${ic('arrow', 'sm')}`}</button>
        </div>
      </div>
    </div>
  </div>`;
}

function done() {
  const d = days[state.day];
  const b = BARBERS.find(x => x.id === state.barber) || BARBERS[0];
  return `${nav('shops')}
  <div class="done-page"><div class="wrap">
    <div class="check-anim"><div><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></div></div>
    <h1 class="serif">Horário confirmado!</h1>
    <p>Pagamento de ${brl(state.amount === 'half' ? total() / 2 : total())} aprovado via Pix. Enviamos o comprovante para o seu e-mail.</p>
    <div class="ticket">
      <div class="main">
        <small>Barbearia</small><h3>Barbearia Vintage Club</h3>
        <div class="grid">
          <div><small>Data</small><b>${DOW[d.getDay()]}, ${d.getDate()} de ${MONTHS[d.getMonth()]}</b></div>
          <div><small>Horário</small><b>${state.slot || '15:15'}</b></div>
          <div><small>Profissional</small><b>${b.name}</b></div>
          <div><small>Serviços</small><b>${picked().map(s => s.name).join(' + ')}</b></div>
        </div>
      </div>
      <div class="stub"><small>Código</small><div class="code">CRT-7F3A</div><span class="pill green" style="background:#d8f3e5;color:#11784a">${ic('check', 'sm')} Pago</span></div>
    </div>
    <div class="done-acts">
      <button class="btn btn-ghost">${ic('cal', 'sm')} Adicionar ao calendário</button>
      <button class="btn btn-ghost">${ic('refresh', 'sm')} Remarcar</button>
      <a href="#/painel" class="btn btn-gold">Ver na agenda da barbearia ${ic('arrow', 'sm')}</a>
    </div>
  </div></div>`;
}

/* ---------------- dashboard ---------------- */
function dashboard() {
  const H = ['09h', '10h', '11h', '12h', '13h', '14h', '15h', '16h', '17h', '18h'];
  const appts = [
    [0, 0, 1.25, 'Marcos V.', 'Combo corte + barba', 'paid'], [0, 1.5, .75, 'João P.', 'Corte masculino', 'paid'], [0, 4, .75, 'Diego R.', 'Degradê', 'dep'], [0, 6.25, 1.25, 'Gustavo M.', 'Combo corte + barba', 'paid', true], [0, 8, .75, 'Paulo T.', 'Corte', 'pend'],
    [1, .5, .8, 'Caio S.', 'Fade navalhado', 'paid'], [1, 2, 1, 'Rodrigo F.', 'Corte + sobrancelha', 'dep'], [1, 4.5, .75, 'Henrique L.', 'Corte', 'paid'], [1, 7, 1.2, 'Victor A.', 'Combo', 'paid'],
    [2, 0, .5, 'Leo M.', 'Barba completa', 'paid'], [2, 1, 1.25, 'Igor N.', 'Combo corte + barba', 'paid'], [2, 3.5, .5, 'Samuel C.', 'Pigmentação', 'pend'], [2, 5, 1, 'Ricardo B.', 'Corte + hidratação', 'dep'], [2, 7.5, .5, 'Daniel O.', 'Barba', 'paid'],
    [3, 1, .75, 'Arthur G.', 'Corte infantil', 'paid'], [3, 2.25, .75, 'Mateus K.', 'Corte', 'dep'], [3, 5.5, 1.25, 'Fábio E.', 'Combo', 'paid'], [3, 8, .75, 'Pedro H.', 'Corte', 'paid'],
  ];
  const L = { paid: ['green', 'Pago'], dep: ['gold', 'Sinal'], pend: ['blue', 'Pix pendente'] };
  const bars = [62, 74, 58, 81, 92, 100, 45];
  return `
  <div class="dash">
    <aside>
      <a href="#/" class="logo"><span class="logo-mark">${ic('scissors')}</span><b>Cort<i>aí</i></b></a>
      <nav class="dnav">
        <a class="on">${ic('grid')} Visão geral</a>
        <a>${ic('cal')} Agenda <span class="badge">18</span></a>
        <a>${ic('users')} Clientes</a>
        <a>${ic('scissors')} Serviços</a>
        <a>${ic('user')} Profissionais</a>
        <a>${ic('wallet')} Pagamentos</a>
        <a>${ic('chart')} Relatórios</a>
        <a>${ic('gift')} Fidelidade</a>
        <a>${ic('cog')} Configurações</a>
      </nav>
      <div class="shopsel"><img src="${U(IMG.interior, 100, 100)}"><div><b>Vintage Club</b><div class="muted" style="font-size:12px">Pinheiros</div></div>${ic('chevd', 'sm')}</div>
    </aside>
    <main class="dmain">
      <div class="dtop">
        <div><h1 class="serif">Bom dia, Rafael</h1><p>Quinta-feira, 26 de novembro · 18 agendamentos hoje</p></div>
        <div class="r"><div class="dsearch">${ic('search', 'sm')} Buscar cliente ou agendamento</div><button class="iconbtn">${ic('bell')}<span class="n"></span></button><button class="btn btn-gold" style="height:44px">${ic('plus', 'sm')} Novo horário</button></div>
      </div>
      <div class="kpis">
        <div class="kpi reveal"><div class="t">Faturamento hoje<span class="ic">${ic('dollar')}</span></div><b>R$ <span data-count="1385">0</span></b><span class="delta">${ic('trend', 'sm')} +18% vs. quinta passada</span></div>
        <div class="kpi reveal d1"><div class="t">Recebido antecipado<span class="ic">${ic('pix')}</span></div><b><span data-count="91">0</span>%</b><span class="delta">${ic('trend', 'sm')} R$ 1.260 já na conta</span></div>
        <div class="kpi reveal d2"><div class="t">Taxa de faltas<span class="ic">${ic('x')}</span></div><b><span data-count="2">0</span>,1%</b><span class="delta">${ic('trenddn', 'sm')} era 14% antes do Cortaí</span></div>
        <div class="kpi reveal d3"><div class="t">Ocupação da agenda<span class="ic">${ic('cal')}</span></div><b><span data-count="87">0</span>%</b><span class="delta">${ic('trend', 'sm')} +9 p.p. no mês</span></div>
      </div>
      <div class="dgrid">
        <div class="card reveal">
          <div class="card-h"><h3>Agenda de hoje</h3><div class="seg"><button class="on">Dia</button><button>Semana</button><button>Mês</button></div></div>
          <div class="sched">
            <div class="hours"><div style="height:44px"></div>${H.map(h => `<div class="hr">${h}</div>`).join('')}</div>
            ${BARBERS.map((b, ci) => `<div class="col"><div class="hd" style="height:44px"><img src="${U(b.img, 80, 80)}">${b.name.split(' ')[0]}</div>${H.map(() => '<div class="line"></div>').join('')}
              ${appts.filter(a => a[0] === ci).map((a, k) => `<div class="appt ${a[5]}" style="top:${44 + a[1] * 64 + 3}px;height:${a[2] * 64 - 6}px;animation-delay:${.3 + (ci * 5 + k) * .06}s;${a[6] ? 'box-shadow:0 0 0 2px var(--gold)' : ''}"><b>${a[3]}</b><span>${a[4]}</span>${a[2] >= .75 ? `<span class="pill ${L[a[5]][0]}">${L[a[5]][1]}</span>` : ''}</div>`).join('')}
            </div>`).join('')}
            <div class="now" style="top:${44 + 5.4 * 64}px"></div>
          </div>
        </div>
        <div style="display:grid;gap:24px;align-content:start">
          <div class="card reveal d1">
            <div class="card-h"><h3>Faturamento da semana</h3><span class="pill green">${ic('trend', 'sm')} +22%</span></div>
            <div class="chart" id="chart">${bars.map((v, i) => `<div class="b ${i === 6 ? 'dim' : ''}"><i data-h="${v}"></i><small>${['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'][i]}</small></div>`).join('')}</div>
          </div>
          <div class="card reveal d2">
            <div class="card-h"><h3>Pagamentos recebidos</h3><span class="muted" style="font-size:13px">Tempo real</span></div>
            <div class="feed">
              ${[[IMG.p5, 'Gustavo M.', 'Combo · 15:15 · Pix', 85, 'green', 'Pago'], [IMG.p4, 'Felipe A.', 'Degradê · 16:00 · Cartão 2x', 60, 'green', 'Pago'], [IMG.p2, 'André L.', 'Corte · 17:30 · Sinal 50%', 27.5, 'gold', 'Sinal'], [IMG.p3, 'Bruno S.', 'Barba · 18:15 · Pix', 40, 'blue', 'Pendente']]
      .map(([im, n, s, v, c, l]) => `<div class="it"><img src="${U(im, 80, 80)}"><div class="x"><b>${n}</b><span>${s}</span></div><div class="v">${brl(v)}<span class="pill ${c}">${l}</span></div></div>`).join('')}
            </div>
          </div>
          <div class="card reveal d3">
            <div class="card-h"><h3>Formas de pagamento</h3></div>
            <div class="donut">
              <svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="48" stroke="#25252b"/><circle cx="60" cy="60" r="48" stroke="#d4a35c" stroke-dasharray="${.64 * 301.6} 301.6" class="dn"/><circle cx="60" cy="60" r="48" stroke="#6aa8ff" stroke-dasharray="${.27 * 301.6} 301.6" stroke-dashoffset="${-.64 * 301.6}"/><circle cx="60" cy="60" r="48" stroke="#3ecf8e" stroke-dasharray="${.09 * 301.6} 301.6" stroke-dashoffset="${-.91 * 301.6}"/></svg>
              <div class="lg"><div><i style="background:#d4a35c"></i>Pix · 64%</div><div><i style="background:#6aa8ff"></i>Cartão · 27%</div><div><i style="background:#3ecf8e"></i>Carteira · 9%</div></div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
  <div class="toast" id="toast"><span class="ic">${ic('pix')}</span><div><b>Novo pagamento recebido</b><span>Gustavo M. pagou R$ 85,00 via Pix · Combo às 15:15</span></div></div>`;
}

/* ---------------- behaviours ---------------- */
let io;
function observe() {
  io && io.disconnect();
  io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      $$('[data-count]', e.target).forEach(countUp);
      if (e.target.matches('[data-count]')) countUp(e.target);
      io.unobserve(e.target);
    }
  }), { threshold: .15, rootMargin: '0px 0px -60px 0px' });
  $$('.reveal').forEach(el => io.observe(el));
}
function countUp(el) {
  if (el.dataset.done) return; el.dataset.done = 1;
  const to = +el.dataset.count, t0 = performance.now(), dur = 1800;
  const f = (t) => { const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4); el.textContent = Math.round(to * e).toLocaleString('pt-BR'); if (p < 1) requestAnimationFrame(f); };
  requestAnimationFrame(f);
}
function navScroll() { const n = $('#nav'); if (n) n.classList.toggle('solid', scrollY > 40); }
addEventListener('scroll', () => {
  navScroll();
  const v = $('.hero video'); if (v) v.style.transform = `scale(1.06) translateY(${scrollY * .25}px)`;
}, { passive: true });

function bindBooking() {
  $$('[data-svc]').forEach(el => el.onclick = () => {
    const id = el.dataset.svc; state.services.has(id) ? state.services.delete(id) : state.services.add(id);
    el.classList.toggle('on', state.services.has(id));
    $('.add', el).innerHTML = ic(state.services.has(id) ? 'check' : 'plus', 'sm');
    refreshSummary();
  });
  $$('[data-barber]').forEach(el => el.onclick = () => { state.barber = el.dataset.barber; $$('[data-barber]').forEach(x => x.classList.toggle('on', x === el)); refreshSummary(); });
  $$('[data-day]').forEach(el => el.onclick = () => { state.day = +el.dataset.day; state.slot = null; rerenderStage(); });
  $$('[data-slot]').forEach(el => el.onclick = () => { state.slot = el.dataset.slot; $$('[data-slot]').forEach(x => x.classList.toggle('on', x === el)); refreshSummary(); });
  $$('[data-pay]').forEach(el => el.onclick = () => { state.pay = el.dataset.pay; rerenderStage(); });
  $$('[data-amount]').forEach(el => el.onclick = () => { state.amount = el.dataset.amount; rerenderStage(); refreshSummary(); });
  const nx = $('#next');
  if (nx) nx.onclick = () => {
    if (state.step < 4) { state.step++; render(); scrollTo(0, 0); return; }
    pay();
  };
  if (state.step === 4 && state.pay === 'pix') startPixTimer();
}
function rerenderStage() { const s = $('#stage'); s.innerHTML = stageHtml(); s.style.animation = 'none'; s.offsetHeight; s.style.animation = ''; bindBooking(); }
function refreshSummary() {
  const sp = $('#sumPanel'); if (sp) { sp.innerHTML = summary(false); return; }
  const p = $('.book-grid .panel');
  if (p) { const btn = $('#next'); const html = summary(true); p.innerHTML = html; p.appendChild(btn); btn.innerHTML = state.step === 4 ? `${ic('shield', 'sm')} Pagar ${brl(state.amount === 'half' ? total() / 2 : total())}` : `Continuar ${ic('arrow', 'sm')}`; }
}
let pixT;
function startPixTimer() {
  clearInterval(pixT); let s = 598;
  pixT = setInterval(() => { const el = $('#pixTimer'); if (!el) return clearInterval(pixT); s--; el.textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }, 1000);
}
function pay() {
  const w = $('#pixWait'), btn = $('#next');
  btn.innerHTML = `<span class="spinner"></span> Processando pagamento…`;
  setTimeout(() => {
    if (w) { w.classList.add('ok'); w.innerHTML = `${ic('check', 'sm')} Pagamento confirmado! Reservando seu horário…`; }
    btn.innerHTML = `${ic('check', 'sm')} Pagamento aprovado`;
  }, 1600);
  setTimeout(() => { location.hash = '#/confirmado'; }, 3000);
}

function bindDash() {
  setTimeout(() => $$('#chart i').forEach(i => i.style.height = i.dataset.h + '%'), 500);
  setTimeout(() => $('#toast') && $('#toast').classList.add('show'), 2600);
}

function render() {
  const h = location.hash.replace('#', '') || '/';
  const parts = h.split('/').filter(Boolean);
  let html;
  if (!parts.length) html = home();
  else if (parts[0] === 'barbearia') html = shop(parts[1]);
  else if (parts[0] === 'agendar') html = booking();
  else if (parts[0] === 'confirmado') html = done();
  else if (parts[0] === 'painel') html = dashboard();
  else html = home();
  view.innerHTML = html;
  view.style.animation = 'none'; view.offsetHeight; view.style.animation = '';
  document.title = parts[0] === 'painel' ? 'Painel · Cortaí' : 'Cortaí · Agendamento em barbearias com pagamento antecipado';
  navScroll(); observe();
  $$('[data-goto]').forEach(a => a.onclick = (e) => { e.preventDefault(); const t = $('#' + a.dataset.goto); t && window.smoothTo(t.offsetTop - 60, 1400); });
  if (['barbearia', 'agendar'].includes(parts[0])) bindBooking();
  if (parts[0] === 'painel') bindDash();
  $$('video').forEach(v => { v.muted = true; v.play().catch(() => { }); });
}
addEventListener('hashchange', () => { scrollTo(0, 0); render(); });

window.smoothTo = (y, dur = 1200) => new Promise(res => {
  const y0 = scrollY, dy = y - y0, t0 = performance.now();
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const f = t => { const p = Math.min(1, (t - t0) / dur); scrollTo(0, y0 + dy * ease(p)); p < 1 ? requestAnimationFrame(f) : res(); };
  requestAnimationFrame(f);
});

render();
