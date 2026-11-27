const U = (id, w = 1200, h) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=80`;

window.IMG = {
  shave: 'photo-1503951914875-452162b0f3f1',
  interior: 'photo-1585747860715-2ba37e788b70',
  razorLine: 'photo-1599351431202-1e0f0137899a',
  tools: 'photo-1621605815971-fbc98d665033',
  cutTop: 'photo-1622286342621-4bd786c2447c',
  blowDry: 'photo-1605497788044-5a32c7078486',
  barberCut: 'photo-1593702295094-aea22597af65',
  chair: 'photo-1512690459411-b9245aed614b',
  clipper: 'photo-1534297635766-a262cdcb8ee4',
  beardBw: 'photo-1517832606299-7ae9b720a186',
  whiteSalon: 'photo-1560066984-138dadb4c035',
  fade: 'photo-1567894340315-735d7c361db0',
  beardBrush: 'photo-1596728325488-58c87691e9af',
  barberClient: 'photo-1622287162716-f311baa1a2b8',
  p1: 'photo-1507003211169-0a1dd7228f2d',
  p2: 'photo-1500648767791-00dcc994a43e',
  p3: 'photo-1506794778202-cad84cf45f1d',
  p4: 'photo-1539571696357-5a69c17a67c6',
  p5: 'photo-1492562080023-ab3db95bfbce',
  p6: 'photo-1519085360753-af0119f7cbe7',
  kid: 'photo-1521490683712-35a1cb235d1c',
  cream: 'photo-1532710093739-9470acff878f',
  cut2: 'photo-1622296089863-eb7fc530daa8',
  clippers: 'photo-1599351431613-18ef1fdd27e1',
};
window.U = U;

window.VIDEO = {
  hero: 'https://assets.mixkit.co/videos/43241/43241-1080.mp4',
  chairs: 'https://assets.mixkit.co/videos/43236/43236-1080.mp4',
  pole: 'https://assets.mixkit.co/videos/363/363-1080.mp4',
};

const I = window.IMG;
window.SHOPS = [
  { slug: 'vintage', name: 'Barbearia Vintage Club', area: 'Pinheiros · São Paulo', rating: 4.9, reviews: 812, from: 45, img: I.interior, dist: '0,8 km', tag: 'Mais agendada', slots: ['14:30', '15:15', '16:00'] },
  { slug: 'navalha', name: 'Navalha de Ouro', area: 'Vila Madalena · São Paulo', rating: 4.8, reviews: 534, from: 50, img: I.barberClient, dist: '1,4 km', tag: 'Toalha quente', slots: ['13:45', '17:30', '18:15'] },
  { slug: 'fadelab', name: 'Studio Fade Lab', area: 'Moema · São Paulo', rating: 4.9, reviews: 1203, from: 40, img: I.fade, dist: '2,1 km', tag: 'Especialista em fade', slots: ['15:00', '15:40', '19:00'] },
  { slug: 'dombigode', name: 'Dom Bigode', area: 'Savassi · Belo Horizonte', rating: 4.7, reviews: 389, from: 38, img: I.chair, dist: '—', tag: 'Barba clássica', slots: ['10:30', '11:15', '14:00'] },
  { slug: 'oldschool', name: 'Old School Barber', area: 'Botafogo · Rio de Janeiro', rating: 4.8, reviews: 677, from: 48, img: I.barberCut, dist: '—', tag: 'Cerveja cortesia', slots: ['16:20', '17:00', '18:40'] },
  { slug: 'nobre', name: 'Corte Nobre', area: 'Batel · Curitiba', rating: 4.9, reviews: 452, from: 55, img: I.cut2, dist: '—', tag: 'Premium', slots: ['09:30', '12:00', '15:30'] },
];

window.SERVICES = [
  { id: 'corte', name: 'Corte masculino', desc: 'Tesoura e máquina, lavagem e finalização', min: 45, price: 55, img: I.cutTop },
  { id: 'barba', name: 'Barba completa', desc: 'Toalha quente, navalha e óleo hidratante', min: 30, price: 40, img: I.shave },
  { id: 'combo', name: 'Combo corte + barba', desc: 'O clássico da casa com 15% de desconto', min: 75, price: 85, img: I.barberClient, badge: 'Popular' },
  { id: 'fade', name: 'Degradê / Fade', desc: 'Navalhado, low, mid ou high fade', min: 50, price: 60, img: I.fade },
  { id: 'pigm', name: 'Pigmentação de barba', desc: 'Preenchimento de falhas com acabamento natural', min: 30, price: 35, img: I.beardBrush },
  { id: 'sobr', name: 'Sobrancelha na navalha', desc: 'Limpeza e desenho discreto', min: 15, price: 20, img: I.razorLine },
  { id: 'infantil', name: 'Corte infantil', desc: 'Até 12 anos, com toda a paciência', min: 35, price: 40, img: I.kid },
  { id: 'hidra', name: 'Hidratação capilar', desc: 'Máscara profissional e massagem', min: 20, price: 30, img: I.blowDry },
];

window.BARBERS = [
  { id: 'rafael', name: 'Rafael Souza', role: 'Barbeiro master', rating: 4.98, img: I.p1, years: 12 },
  { id: 'lucas', name: 'Lucas Almeida', role: 'Especialista em fade', rating: 4.95, img: I.p2, years: 8 },
  { id: 'thiago', name: 'Thiago Ribeiro', role: 'Barba & navalha', rating: 4.93, img: I.p3, years: 10 },
  { id: 'bruno', name: 'Bruno Costa', role: 'Cortes clássicos', rating: 4.91, img: I.p6, years: 6 },
];

window.REVIEWS = [
  { name: 'Gustavo M.', img: I.p5, text: 'Paguei pelo app, cheguei no horário e sentei direto na cadeira. Nunca mais fico esperando em fila de barbearia.', stars: 5, when: 'há 2 dias' },
  { name: 'Felipe A.', img: I.p4, text: 'O Pix confirma na hora e o lembrete chega certinho. O Rafael fez o melhor degradê que já tive.', stars: 5, when: 'há 1 semana' },
  { name: 'André L.', img: I.p2, text: 'Remarquei pelo celular em 10 segundos, sem ligar pra ninguém. Muito prático.', stars: 5, when: 'há 3 semanas' },
];

window.brl = (v) => 'R$ ' + v.toFixed(2).replace('.', ',');
