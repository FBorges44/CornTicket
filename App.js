/* ============================================================
   CornTicket — app.js
   ============================================================ */

/* ---------- Dados dos filmes ---------- */
const movies = {
  buppe: {
    img: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=800&q=80',
    thumb: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=200&q=80',
    title: 'Buppe 2',
    year: '2022',
    dur: '110 min',
    dur2: '1h50',
    age: '18+',
    genre: 'Drama',
    rating: '8.2',
    desc: 'Uma história épica de amor e destino. Dois amigos separados na morte durante a era Ayutthaya renascem na era Rattanakosin. Mas apenas um acredita no destino — e apenas um encontrará sua amada.',
  },
  minions: {
    img: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&q=80',
    thumb: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=200&q=80',
    title: 'Minions: The Rise',
    year: '2022',
    dur: '105 min',
    dur2: '1h45',
    age: 'Livre',
    genre: 'Animação',
    rating: '7.5',
    desc: 'Antes de ser um vilão famoso, Gru era apenas um garoto de 12 anos obcecado em se juntar ao grupo de super-vilões chamado Vicious 6. Uma aventura hilária pelos anos 70!',
  },
  jjk: {
    img: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&q=80',
    thumb: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=200&q=80',
    title: 'Jujutsu Kaisen 0',
    year: '2022',
    dur: '105 min',
    dur2: '1h45',
    age: '14+',
    genre: 'Ação',
    rating: '8.9',
    desc: 'Yuta Okkotsu é atormentado pelo espírito de sua amiga de infância. Aceito na Escola de Feitiçaria, ele descobre que para proteger os outros, deve enfrentar a mais poderosa maldição já vista.',
  },
  emergency: {
    img: 'https://images.unsplash.com/photo-1569982175971-d92b01cf8694?w=800&q=80',
    thumb: 'https://images.unsplash.com/photo-1569982175971-d92b01cf8694?w=200&q=80',
    title: 'Emergency Decl.',
    year: '2022',
    dur: '132 min',
    dur2: '2h12',
    age: '16+',
    genre: 'Thriller',
    rating: '7.1',
    desc: 'Um passageiro ameaça liberar um vírus letal a bordo. Com o avião impedido de pousar e pânico total, um policial em terra e um médico a bordo travam uma corrida contra a morte.',
  },
  avengers: {
    img: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&q=80',
    thumb: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=200&q=80',
    title: 'Destaque da Semana',
    year: '2024',
    dur: '148 min',
    dur2: '2h28',
    age: '12+',
    genre: 'Ação',
    rating: '9.1',
    desc: 'O maior espetáculo do ano. Uma batalha épica que reúne os maiores heróis em uma missão impossível. Prepare-se para cenas de dar arrepio que vão ficar na sua memória para sempre.',
  },
};

/* ---------- Mapa de assentos ---------- */
const ROWS = ['H','G','F','E','D','C','B','A'];
const TAKEN = {
  H: [2, 3, 8, 9],
  G: [4, 5],
  F: [1, 6, 7],
  E: [3, 9, 10],
  D: [2, 5],
  C: [7, 8],
  B: [1, 2, 9, 10],
  A: [],
};

/* ---------- Estado global ---------- */
let currentMovie = 'buppe';
let selectedSeats = [];

/* ============================================================
   Navegação entre telas
   ============================================================ */
function go(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('on'));
  document.getElementById(screenId).classList.add('on');

  if (screenId === 'seats') buildSeats();
}

/* ============================================================
   Tela de detalhe do filme
   ============================================================ */
function showDetail(key) {
  currentMovie = key;
  const m = movies[key];

  document.getElementById('d-img').src   = m.img;
  document.getElementById('d-title').textContent = m.title;
  document.getElementById('d-year').textContent  = m.year;
  document.getElementById('d-dur').textContent   = m.dur;
  document.getElementById('d-dur2').textContent  = m.dur2;
  document.getElementById('d-age').textContent   = m.age;
  document.getElementById('d-genre').textContent = m.genre;
  document.getElementById('d-rat').textContent   = m.rating;
  document.getElementById('d-desc').textContent  = m.desc;

  // Pré-preenche pagamento e ingresso
  document.getElementById('pay-img').src      = m.thumb;
  document.getElementById('pay-title').textContent = m.title;
  document.getElementById('tk-img').src        = m.img;
  document.getElementById('tk-title').textContent  = m.title;

  go('detail');
}

/* ============================================================
   Mapa de assentos
   ============================================================ */
function buildSeats() {
  selectedSeats = [];
  updateSeatFooter();

  const grid = document.getElementById('sgrid');
  grid.innerHTML = '';

  ROWS.forEach(row => {
    const rowEl = document.createElement('div');
    rowEl.className = 'srow';

    // Label esquerdo
    const lblL = document.createElement('div');
    lblL.className = 'rlbl';
    lblL.textContent = row;
    rowEl.appendChild(lblL);

    for (let i = 1; i <= 10; i++) {
      // Espaço central entre assentos 5 e 6
      if (i === 6) {
        const gap = document.createElement('div');
        gap.className = 'sgap';
        rowEl.appendChild(gap);
      }

      const seat = document.createElement('div');
      const isTaken = TAKEN[row] && TAKEN[row].includes(i);
      seat.className = 'seat ' + (isTaken ? 'tk' : 'av');
      seat.dataset.id = row + i;

      if (!isTaken) {
        seat.addEventListener('click', () => toggleSeat(seat, row + i));
      }

      rowEl.appendChild(seat);
    }

    // Label direito
    const lblR = document.createElement('div');
    lblR.className = 'rlbl';
    lblR.textContent = row;
    rowEl.appendChild(lblR);

    grid.appendChild(rowEl);
  });
}

function toggleSeat(el, id) {
  if (el.classList.contains('sl')) {
    el.classList.remove('sl');
    el.classList.add('av');
    selectedSeats = selectedSeats.filter(s => s !== id);
  } else {
    el.classList.add('sl');
    el.classList.remove('av');
    selectedSeats.push(id);
  }
  updateSeatFooter();
}

function updateSeatFooter() {
  const selText   = document.getElementById('sel-t');
  const paySeats  = document.getElementById('pay-seats');
  const tkSeats   = document.getElementById('tk-seats');
  const payTotal  = document.getElementById('pay-total');

  if (selectedSeats.length > 0) {
    const seatsStr = selectedSeats.join(', ');
    selText.textContent  = seatsStr;
    if (paySeats) paySeats.textContent = seatsStr;
    if (tkSeats)  tkSeats.textContent  = seatsStr;
    if (payTotal) payTotal.textContent = '฿ ' + Math.round(selectedSeats.length * 250);
  } else {
    selText.textContent  = 'nenhum';
    if (paySeats) paySeats.textContent = '—';
    if (payTotal) payTotal.textContent = '฿ 0';
  }
}

/* ============================================================
   Seleção de formas de pagamento
   ============================================================ */

// Desativa todos os métodos
function clearAllPayment() {
  document.querySelectorAll('.pm, .pix-section, .crypto-section').forEach(el => {
    el.classList.remove('on');
    const radio = el.querySelector('.pm-radio');
    if (radio) {
      radio.style.borderColor = '';
      radio.style.background  = 'transparent';
      radio.innerHTML = '';
    }
  });
}

// Ativa rádio azul (cartões / outras formas)
function selM(el) {
  clearAllPayment();
  el.classList.add('on');
  const radio = el.querySelector('.pm-radio');
  if (radio) {
    radio.style.borderColor = 'var(--blue)';
    radio.style.background  = 'var(--blue)';
    radio.innerHTML = '<span style="width:6px;height:6px;border-radius:50%;background:#fff;display:block"></span>';
  }
}

// Ativa rádio verde (PIX)
function selPix(el) {
  clearAllPayment();
  el.classList.add('on');
  const radio = el.querySelector('.pm-radio');
  if (radio) {
    radio.style.borderColor = 'var(--green)';
    radio.style.background  = 'transparent';
    radio.innerHTML = '<span style="width:6px;height:6px;border-radius:50%;background:var(--green);display:block"></span>';
  }
}

// Ativa rádio roxo (Cripto)
function selCrypto(el) {
  clearAllPayment();
  el.classList.add('on');
  const radio = el.querySelector('.pm-radio');
  if (radio) {
    radio.style.borderColor = 'var(--purple)';
    radio.style.background  = 'transparent';
    radio.innerHTML = '<span style="width:6px;height:6px;border-radius:50%;background:var(--purple);display:block"></span>';
  }
}

/* ============================================================
   Chips de datas e horários (toggle)
   ============================================================ */
function setupChips(containerId) {
  const chips = document.querySelectorAll('#' + containerId + ' .chip');
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('on'));
      chip.classList.add('on');
    });
  });
}

/* ============================================================
   Filtros de categoria (Home)
   ============================================================ */
function setupCats() {
  document.querySelectorAll('.cat').forEach(cat => {
    cat.addEventListener('click', () => {
      document.querySelectorAll('.cat').forEach(c => c.classList.remove('on'));
      cat.classList.add('on');
    });
  });
}

/* ============================================================
   Init
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  setupChips('dates');
  setupChips('times');
  setupCats();
});