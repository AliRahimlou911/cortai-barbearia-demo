const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $('#app');
const st = { svcs: new Set(['combo']), barber: 'rafael', day: 0, time: null, pay: 'pix', tab: 'home' };
const DOW = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const base = new Date(2026, 10, 26);
const days = Array.from({ length: 10 }, (_, i) => { const d = new Date(base); d.setDate(base.getDate() + i); return d; });
const picked = () => SERVICES.filter(s => st.svcs.has(s.id));
const total = () => picked().reduce((a, s) => a + s.price, 0);
const mins = () => picked().reduce((a, s) => a + s.min, 0);
const r1 = (n) => String(n).replace('.', ',');

const tabbar = () => `<nav class="tabbar" id="tabbar">
  ${[['home', 'home', 'Início'], ['search', 'search', 'Buscar'], ['agenda', 'cal', 'Agenda'], ['user', 'user', 'Perfil']].map(([k, i, n]) => `<button class="${st.tab === k ? 'on' : ''}" data-tab="${k}">${ic(i)}${n}</button>`).join('')}
</nav>`;

const S = {
  home: () => `
    <div class="top"><div class="hello"><small>${ic('pin', 'sm')} Pinheiros, São Paulo ${ic('chevd', 'sm')}</small><b class="serif">Olá, Gustavo</b></div>
      <div style="display:flex;gap:10px"><div class="round">${ic('bell')}<span class="n"></span></div><img class="av" src="${U(IMG.p5, 120, 120)}"></div></div>
    <div class="searchbar">${ic('search')} Barbearia, serviço ou barbeiro<span class="f">${ic('filter', 'sm')}</span></div>
    <div class="next-appt reveal"><small>Próximo horário</small><h4>Vintage Club · Combo corte + barba</h4>
      <div class="row"><span>${ic('cal', 'sm')} Sáb, 28 nov</span><span>${ic('clock', 'sm')} 10:30</span><span>${ic('check', 'sm')} Pago</span></div></div>
    <div class="h"><h3 class="serif">Serviços</h3><a>Ver todos</a></div>
    <div class="chips">${[['Corte', 'cutTop'], ['Barba', 'shave'], ['Fade', 'fade'], ['Navalha', 'razorLine'], ['Infantil', 'kid'], ['Pigment.', 'beardBrush']].map(([n, k], i) => `<div class="chip ${i === 0 ? 'on' : ''}"><i><img src="${U(IMG[k], 160, 160)}"></i><span>${n}</span></div>`).join('')}</div>
    <div class="h"><h3 class="serif">Perto de você</h3><a>Mapa</a></div>
    <div class="hcards" id="near">${SHOPS.slice(0, 4).map(s => `
      <button class="hcard" data-open="${s.slug}"><div class="ph"><img src="${U(s.img, 600, 360)}"><span class="tag">${s.tag}</span><span class="rt">${ic('star', 'sm')} ${r1(s.rating)}</span></div>
      <div class="bd"><b>${s.name}</b><div class="m"><span>${s.area.split(' · ')[0]} · ${s.dist}</span><span>a partir de ${brl(s.from)}</span></div>
      <div class="mini-slots">${s.slots.map(t => `<span>${t}</span>`).join('')}</div></div></button>`).join('')}</div>
    <div class="h"><h3 class="serif">Mais bem avaliadas</h3><a>Ver todas</a></div>
    <div class="list">${SHOPS.slice(2).map(s => `<div class="li reveal"><img src="${U(s.img, 200, 200)}"><div><b>${s.name}</b><div class="m">${s.area}</div><div class="m star gold" style="display:flex;gap:4px;align-items:center">${ic('star', 'sm')} ${r1(s.rating)} · ${s.reviews} avaliações</div></div><div class="p muted">desde<br><b style="color:var(--text)">${brl(s.from)}</b></div></div>`).join('')}</div>
    ${tabbar()}`,

  shop: () => {
    const s = SHOPS[0];
    return `
    <div class="cover"><img src="${U(s.img, 900, 700)}"><div class="bar"><button class="round" data-back>${ic('left')}</button><div style="display:flex;gap:10px"><span class="round">${ic('share')}</span><span class="round">${ic('heart')}</span></div></div></div>
    <div class="shop-h"><span class="pill green">Aberto agora · até 21h</span><h1 class="serif" style="margin-top:10px">${s.name}</h1>
      <div class="m"><span class="star gold" style="display:flex;gap:4px;align-items:center;font-weight:700">${ic('star', 'sm')} 4,9</span><span>${s.reviews} avaliações</span><span>· ${s.dist}</span></div></div>
    <div class="seg"><button class="on">Serviços</button><button>Equipe</button><button>Avaliações</button></div>
    <div class="lbl" style="margin-top:22px">${ic('scissors', 'sm')} Escolha os serviços</div>
    <div class="list" id="svcs">${SERVICES.slice(0, 6).map(v => `
      <button class="svc ${st.svcs.has(v.id) ? 'on' : ''}" data-svc="${v.id}"><img src="${U(v.img, 160, 160)}"><div><b>${v.name}</b><div class="m">${v.min} min</div></div>
      <div class="r"><span class="pr">${brl(v.price)}</span><span class="add">${ic(st.svcs.has(v.id) ? 'check' : 'plus', 'sm')}</span></div></button>`).join('')}</div>
    <div class="lbl">${ic('user', 'sm')} Profissional</div>
    <div class="team">${BARBERS.map(b => `<button class="tm ${st.barber === b.id ? 'on' : ''}" data-barber="${b.id}"><img src="${U(b.img, 160, 160)}"><b>${b.name.split(' ')[0]}</b><span>★ ${r1(b.rating)}</span></button>`).join('')}</div>
    <div style="height:40px"></div>
    <div class="cta-bar" id="cta"><div class="t"><small>${picked().length} serviço(s) · ${mins()} min</small><b id="tot">${brl(total())}</b></div><button class="btn" data-go="time">Escolher horário ${ic('arrow', 'sm')}</button></div>`;
  },

  time: () => {
    const taken = ['09:00', '10:30', '13:00', '14:30', '18:15'];
    const T = ['09:00', '09:45', '10:30', '11:15', '13:00', '13:45', '14:30', '15:15', '16:00', '16:45', '17:30', '18:15', '19:00', '19:45', '20:30'];
    const b = BARBERS.find(x => x.id === st.barber);
    return `
    <div class="hdr"><button class="round" data-back>${ic('left')}</button><h2>Data e horário</h2></div>
    <div class="prog"><i class="on"></i><i class="on"></i><i></i></div>
    <div class="box" style="margin-top:20px;display:flex;gap:12px;align-items:center"><img src="${U(b.img, 120, 120)}" style="width:48px;height:48px;border-radius:50%;object-fit:cover"><div><b style="font-size:15px">${b.name}</b><div class="muted" style="font-size:12.5px;margin-top:2px">${picked().map(s => s.name).join(' + ')} · ${mins()} min</div></div></div>
    <div class="month"><b class="serif">Novembro 2026</b><div style="display:flex;gap:8px"><span class="round" style="width:36px;height:36px">${ic('left', 'sm')}</span><span class="round" style="width:36px;height:36px">${ic('chev', 'sm')}</span></div></div>
    <div class="dates">${days.map((d, i) => `<button class="dt ${i === st.day ? 'on' : ''}" data-day="${i}"><small>${i === 0 ? 'Hoje' : DOW[d.getDay()]}</small><b>${d.getDate()}</b></button>`).join('')}</div>
    <div class="lbl">${ic('sun', 'sm')} Horários disponíveis</div>
    <div class="times">${T.map(t => `<button class="tt ${taken.includes(t) && st.day === 0 ? 'off' : ''} ${st.time === t ? 'on' : ''}" data-time="${t}">${t}</button>`).join('')}</div>
    <div class="box" style="margin-top:22px;display:flex;gap:12px;font-size:13px;line-height:1.55;color:#ddd3c2;background:rgba(212,163,92,.07);border-color:rgba(212,163,92,.2)">${ic('shield', 'gold')}<span>Cancelamento grátis até 2h antes. O pagamento antecipado garante o seu horário.</span></div>
    <div class="cta-bar show" id="cta"><div class="t"><small id="when">${st.time ? 'Hoje às ' + st.time : 'Selecione um horário'}</small><b>${brl(total())}</b></div><button class="btn" data-go="pay" ${st.time ? '' : 'style="opacity:.45"'} id="toPay">Ir para pagamento</button></div>`;
  },

  pay: () => `
    <div class="hdr"><button class="round" data-back>${ic('left')}</button><h2>Pagamento</h2></div>
    <div class="prog"><i class="on"></i><i class="on"></i><i class="on"></i></div>
    <div class="box" style="margin-top:20px">
      <div style="display:flex;gap:12px;align-items:center;margin-bottom:10px"><img src="${U(SHOPS[0].img, 120, 120)}" style="width:46px;height:46px;border-radius:12px;object-fit:cover"><div><b>Barbearia Vintage Club</b><div class="muted" style="font-size:12.5px;margin-top:2px">Hoje, 26 nov · ${st.time} · ${BARBERS.find(b => b.id === st.barber).name}</div></div></div>
      ${picked().map(s => `<div class="srow"><span class="muted">${s.name}</span><b>${brl(s.price)}</b></div>`).join('')}
      <div class="srow"><span class="muted">Taxa de serviço</span><b style="color:var(--green)">Grátis</b></div>
      <div class="srow"><b>Total</b><b class="serif" style="font-size:20px">${brl(total())}</b></div>
    </div>
    <div class="lbl">${ic('wallet', 'sm')} Forma de pagamento</div>
    <div class="opts">
      ${[['pix', 'pix', 'Pix', 'Aprovação na hora'], ['card', 'card', 'Cartão •••• 7810', 'Crédito · até 3x sem juros'], ['half', 'ticket', 'Sinal de 50%', `${brl(total() / 2)} agora, resto no local`]].map(([k, i, n, d]) => `<button class="opt ${st.pay === k ? 'on' : ''}" data-pay="${k}"><span class="ic">${ic(i)}</span><div><b>${n}</b><span>${d}</span></div><span class="rad">${ic('check', 'sm')}</span></button>`).join('')}
    </div>
    <div id="pixArea"></div>
    <div style="height:20px"></div>
    <div class="cta-bar show"><button class="btn" id="payBtn">${ic('shield', 'sm')} Pagar ${brl(total())}</button></div>`,

  success: () => `
    <div class="succ">
      <div class="burst"><div><svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></div></div>
      <h1 class="serif">Tudo certo!</h1>
      <p>Pagamento de ${brl(total())} aprovado.<br>Seu horário está garantido.</p>
      <div class="tk"><div class="a"><small>Barbearia</small><h3>Barbearia Vintage Club</h3>
        <div class="g"><div><small>Data</small><b>Qui, 26 nov</b></div><div><small>Horário</small><b>${st.time}</b></div><div><small>Profissional</small><b>${BARBERS.find(b => b.id === st.barber).name}</b></div><div><small>Duração</small><b>${mins()} min</b></div></div></div>
        <div class="c"><div><small>Código</small><div class="code">CRT-7F3A</div></div><span class="pill green" style="background:#d8f3e5;color:#11784a">${ic('check', 'sm')} Pago</span></div></div>
      <div class="acts"><button class="btn ghost">${ic('cal', 'sm')} Calendário</button><button class="btn" data-tab="agenda">Meus horários</button></div>
    </div>`,

  agenda: () => `
    <div class="top"><div class="hello"><small>Seus agendamentos</small><b class="serif">Agenda</b></div><div class="round">${ic('filter')}</div></div>
    <div class="seg" style="margin-top:6px"><button class="on">Próximos</button><button>Anteriores</button></div>
    <div class="lbl" style="margin-top:22px">Hoje</div>
    <div class="ag">
      <div class="agc reveal"><div class="t"><img src="${U(SHOPS[0].img, 160, 160)}"><div><b>Barbearia Vintage Club</b><div class="muted" style="font-size:12.5px;margin-top:3px">${picked().map(s => s.name).join(' + ')}</div></div><span class="pill green" style="margin-left:auto">Pago</span></div>
        <div class="b"><span>${ic('clock', 'sm')} ${st.time || '15:15'} · ${mins()} min</span><span>${ic('user', 'sm')} ${BARBERS.find(b => b.id === st.barber).name.split(' ')[0]}</span><span>${ic('pin', 'sm')} 0,8 km</span></div>
        <div class="f"><button>Remarcar</button><button>Como chegar</button></div></div>
    </div>
    <div class="lbl">Sábado, 28 nov</div>
    <div class="ag">
      <div class="agc reveal"><div class="t"><img src="${U(SHOPS[2].img, 160, 160)}"><div><b>Studio Fade Lab</b><div class="muted" style="font-size:12.5px;margin-top:3px">Degradê / Fade</div></div><span class="pill gold" style="margin-left:auto">Sinal pago</span></div>
        <div class="b"><span>${ic('clock', 'sm')} 10:30 · 50 min</span><span>${ic('user', 'sm')} Lucas</span><span>${ic('pin', 'sm')} 2,1 km</span></div>
        <div class="f"><button>Cancelar</button><button>Ver detalhes</button></div></div>
    </div>
    <div class="lbl">Fidelidade</div>
    <div class="box reveal" style="display:flex;align-items:center;gap:14px"><span style="width:48px;height:48px;border-radius:14px;display:grid;place-items:center;background:rgba(212,163,92,.14);color:var(--gold)">${ic('gift', 'lg')}</span><div style="flex:1"><b>8 de 10 cortes</b><div style="height:6px;border-radius:6px;background:var(--line2);margin-top:8px;overflow:hidden"><i style="display:block;height:100%;width:80%;background:var(--gold)"></i></div><div class="muted" style="font-size:12px;margin-top:6px">Faltam 2 para um corte grátis</div></div></div>
    ${tabbar()}`,
};

function qrSvg() {
  const N = 29; let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647; let r = '';
  const f = (x, y, ox, oy) => x >= ox && x < ox + 8 && y >= oy && y < oy + 8;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { if (f(x, y, 0, 0) || f(x, y, N - 8, 0) || f(x, y, 0, N - 8)) continue; if (rnd() > .5) r += `<rect x="${x}" y="${y}" width="1" height="1"/>`; }
  const F = (x, y) => `<rect x="${x}" y="${y}" width="7" height="7" fill="#111"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3" fill="#111"/>`;
  return `<svg viewBox="0 0 ${N} ${N}" shape-rendering="crispEdges"><g fill="#111">${r}</g>${F(0, 0)}${F(N - 7, 0)}${F(0, N - 7)}</svg>`;
}

let cur = null, hist = [];
function go(name, dir = 'enter') {
  const el = document.createElement('div');
  el.className = 'screen ' + (dir === 'tab' ? 'fade' : dir);
  el.innerHTML = S[name]();
  el.dataset.name = name;
  el.addEventListener('animationend', (e) => { if (e.target === el) el.classList.remove('enter', 'fade', 'back'); });
  setTimeout(() => el.classList.remove('enter', 'fade', 'back'), 650);
  app.appendChild(el);
  if (cur) { const old = cur; if (dir === 'enter') old.classList.add('leave'); setTimeout(() => old.remove(), dir === 'tab' ? 0 : 560); }
  cur = el;
  bind(el, name);
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { root: el, threshold: .1 });
  $$('.reveal', el).forEach(x => io.observe(x));
  if (name === 'shop') setTimeout(() => $('#cta', el).classList.add('show'), 500);
}
function open(name) { hist.push(cur.dataset.name); go(name, 'enter'); }
function back() {
  const prev = hist.pop() || 'home';
  const el = document.createElement('div'); el.className = 'screen back'; el.innerHTML = S[prev](); el.dataset.name = prev; el.addEventListener('animationend', (e) => { if (e.target === el) el.classList.remove('back'); }); setTimeout(() => el.classList.remove('back'), 650);
  app.insertBefore(el, cur); const old = cur; old.style.zIndex = 5; old.style.transition = 'transform .5s cubic-bezier(.22,.8,.24,1)'; old.style.transform = 'translateX(100%)';
  setTimeout(() => old.remove(), 520); cur = el; bind(el, prev);
}

function bind(el, name) {
  $$('[data-open]', el).forEach(b => b.onclick = () => open('shop'));
  $$('[data-back]', el).forEach(b => b.onclick = back);
  $$('[data-go]', el).forEach(b => b.onclick = () => { if (b.dataset.go === 'pay' && !st.time) return; open(b.dataset.go); });
  $$('[data-tab]', el).forEach(b => b.onclick = () => { st.tab = b.dataset.tab; hist = []; go(S[st.tab] ? st.tab : 'home', 'tab'); });
  $$('[data-svc]', el).forEach(b => b.onclick = () => {
    const id = b.dataset.svc; st.svcs.has(id) ? st.svcs.delete(id) : st.svcs.add(id);
    b.classList.toggle('on', st.svcs.has(id)); $('.add', b).innerHTML = ic(st.svcs.has(id) ? 'check' : 'plus', 'sm');
    $('#tot', el).textContent = brl(total()); $('#cta small', el).textContent = `${picked().length} serviço(s) · ${mins()} min`;
  });
  $$('[data-barber]', el).forEach(b => b.onclick = () => { st.barber = b.dataset.barber; $$('[data-barber]', el).forEach(x => x.classList.toggle('on', x === b)); });
  $$('[data-day]', el).forEach(b => b.onclick = () => { st.day = +b.dataset.day; $$('[data-day]', el).forEach(x => x.classList.toggle('on', x === b)); });
  $$('[data-time]', el).forEach(b => b.onclick = () => {
    if (b.classList.contains('off')) return; st.time = b.dataset.time;
    $$('[data-time]', el).forEach(x => x.classList.toggle('on', x === b));
    $('#when', el).textContent = 'Hoje às ' + st.time; $('#toPay', el).style.opacity = 1;
  });
  $$('[data-pay]', el).forEach(b => b.onclick = () => { st.pay = b.dataset.pay; $$('[data-pay]', el).forEach(x => x.classList.toggle('on', x === b)); });
  const pb = $('#payBtn', el);
  if (pb) pb.onclick = () => {
    const area = $('#pixArea', el);
    area.innerHTML = `<div class="lbl">${ic('pix', 'sm')} Pague com Pix</div><div class="qrwrap" style="animation:fIn .6s both"><div class="qr">${qrSvg()}<span class="scan"></span></div><div class="muted" style="font-size:13px;margin-top:14px">Escaneie ou copie o código · expira em 09:59</div><div class="state" id="pst"><span class="spinner"></span> Aguardando pagamento…</div></div>`;
    pb.innerHTML = `${ic('copy', 'sm')} Copiar código Pix`;
    setTimeout(() => appScroll(el.scrollHeight - el.clientHeight, 900), 200);
    setTimeout(() => { const p = $('#pst', el); p.classList.add('ok'); p.innerHTML = `${ic('check', 'sm')} Pagamento confirmado!`; }, 3600);
    setTimeout(() => { hist = []; go('success', 'enter'); notify(); }, 5000);
  };
}
function notify() {
  const n = $('#notif');
  setTimeout(() => n.classList.add('show'), 2400);
  setTimeout(() => n.classList.remove('show'), 6400);
}
window.appScroll = (y, dur = 1200) => new Promise(res => {
  const el = cur, y0 = el.scrollTop, dy = y - y0, t0 = performance.now();
  const e = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const f = t => { const p = Math.min(1, (t - t0) / dur); el.scrollTop = y0 + dy * e(p); p < 1 ? requestAnimationFrame(f) : res(); };
  requestAnimationFrame(f);
});
window.hScroll = (sel, x, dur = 1000) => new Promise(res => {
  const el = $(sel, cur); el.style.scrollSnapType = 'none'; const x0 = el.scrollLeft, dx = x - x0, t0 = performance.now();
  const e = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const f = t => { const p = Math.min(1, (t - t0) / dur); el.scrollLeft = x0 + dx * e(p); p < 1 ? requestAnimationFrame(f) : res(); };
  requestAnimationFrame(f);
});
go('home', 'tab');
