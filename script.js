// ===== THEME TOGGLE =====
const themeSwitch = document.getElementById('themeSwitch');
const html = document.documentElement;

themeSwitch.addEventListener('change', () => {
  html.setAttribute('data-theme', themeSwitch.checked ? 'dark' : 'light');
});

// ===== CONTADOR DE PRODUTOS =====
let count = 0;
const target = 12;
const countEl = document.getElementById('prodCount');

function animateCount() {
  const interval = setInterval(() => {
    if (count < target) {
      count++;
      countEl.textContent = count;
    } else {
      clearInterval(interval);
    }
  }, 120);
}

const heroObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) animateCount();
}, { threshold: 0.3 });

const heroSection = document.querySelector('.hero');
if (heroSection) heroObserver.observe(heroSection);

// ===== TIMELINE SEU DIA =====
const periods = {
  manha: {
    title: '🌅 Manhã — 06h às 09h',
    items: [
      '<strong>Café, pão, manteiga, leite, ovos, frutas</strong> — tudo direto do campo para a sua mesa.',
      'A <strong>pasta de dente</strong> contém glicerina derivada de óleos vegetais, como a soja.',
      'O <strong>algodão da sua roupa</strong> é uma das culturas mais importantes do agro brasileiro.',
      'O <strong>papel higiênico e a toalha</strong> vêm da celulose de eucalipto — plantado e colhido no campo.',
    ]
  },
  transporte: {
    title: '🚌 Transporte — 09h às 10h',
    items: [
      'Os <strong>pneus do ônibus ou carro</strong> são feitos de borracha natural extraída da seringueira.',
      'O <strong>etanol no tanque</strong> vem da cana-de-açúcar cultivada pelo agro brasileiro.',
      'Plásticos e borrachas de <strong>bancos e painéis</strong> têm origem em matérias-primas vegetais.',
      'O Brasil é líder mundial em <strong>biocombustíveis</strong> graças à produção agrícola.',
    ]
  },
  estudos: {
    title: '📚 Estudos / Trabalho — 10h às 17h',
    items: [
      'O <strong>caderno e o livro</strong> são feitos de celulose de árvores plantadas e colhidas pelo agro.',
      'A <strong>caneta</strong> usa plásticos e tintas com componentes de origem vegetal.',
      'A <strong>borracha de apagar</strong> vem do látex natural da seringueira.',
      'Até a cola do seu estojo tem origem em <strong>matérias-primas agropecuárias</strong>.',
    ]
  },
  tec: {
    title: '📱 Tecnologia — 17h às 19h',
    items: [
      'O <strong>silício dos chips</strong> é processado com químicos derivados de plantas e carvão vegetal.',
      'Componentes plásticos do <strong>celular e computador</strong> têm origem em biopolímeros.',
      'A <strong>tela do seu celular</strong> usa adesivos de origem vegetal no processo de fabricação.',
      'Baterias modernas são pesquisadas com materiais de origem <strong>natural e sustentável</strong>.',
    ]
  },
  alimentacao: {
    title: '🍔 Alimentação — 19h às 21h',
    items: [
      'Do <strong>arroz e feijão</strong> ao hambúrguer — tudo começa no campo.',
      'O <strong>óleo de cozinha</strong> vem da soja, palma ou girassol — culturas do agronegócio.',
      'O <strong>açúcar, o sal temperado e os condimentos</strong> são produtos 100% agropecuários.',
      'Mesmo a <strong>cerveja e o refrigerante</strong> têm milho, cevada ou cana como base.',
    ]
  },
  noite: {
    title: '🌙 Noite — 21h às 06h',
    items: [
      'O <strong>colchão e o travesseiro</strong> são feitos de algodão, látex ou fibras naturais do campo.',
      'O <strong>lençol de algodão</strong> é um dos produtos têxteis mais colhidos no Brasil.',
      'O <strong>creme hidratante e o xampu</strong> que você usou têm óleos e extratos vegetais.',
      'Até o <strong>material da sua cama</strong> passa pelo agro antes de chegar até você.',
    ]
  }
};

function renderPeriod(key) {
  const data = periods[key];
  const content = document.getElementById('periodContent');
  content.style.opacity = '0';
  setTimeout(() => {
    content.innerHTML = `
      <h3>${data.title}</h3>
      <ul>${data.items.map(i => `<li>${i}</li>`).join('')}</ul>
    `;
    content.style.opacity = '1';
  }, 200);
}

const timelineItems = document.querySelectorAll('.timeline-item');
timelineItems.forEach(item => {
  item.addEventListener('click', () => {
    timelineItems.forEach(i => i.classList.remove('active'));
    item.classList.add('active');
    renderPeriod(item.dataset.period);
  });
});

renderPeriod('manha');

// ===== QUIZ =====
const questions = [
  {
    q: 'Qual porcentagem do PIB brasileiro é representada pelo agronegócio?',
    options: ['10%', '27%', '40%', '15%'],
    correct: 1,
    feedback: 'O agronegócio responde por cerca de 27% do PIB do Brasil, sendo um dos setores mais importantes da economia!'
  },
  {
    q: 'De onde vem a borracha dos pneus de carros e ônibus?',
    options: ['Petróleo sintético', 'Seringueira (planta cultivada no campo)', 'Plástico reciclado', 'Resina mineral'],
    correct: 1,
    feedback: 'A borracha natural vem do látex da seringueira, uma árvore cultivada principalmente em regiões tropicais como o Brasil!'
  },
  {
    q: 'O Brasil é o maior exportador mundial de qual produto agrícola?',
    options: ['Arroz', 'Trigo', 'Soja', 'Milho'],
    correct: 2,
    feedback: 'O Brasil é o maior produtor e exportador de soja do mundo, responsável por mais de 35% da produção global!'
  },
  {
    q: 'Qual tecnologia moderna é usada para monitorar lavouras com câmeras que detectam doenças antes do olho humano?',
    options: ['Telescópios', 'Drones com câmeras multiespectrais', 'Binóculos digitais', 'Câmeras de segurança'],
    correct: 1,
    feedback: 'Drones equipados com câmeras multiespectrais identificam estresse hídrico, pragas e doenças com muito mais precisão e rapidez!'
  },
  {
    q: 'De qual planta vem o etanol usado como combustível no Brasil?',
    options: ['Milho', 'Soja', 'Cana-de-açúcar', 'Mandioca'],
    correct: 2,
    feedback: 'O etanol brasileiro é feito principalmente de cana-de-açúcar, tornando o Brasil líder mundial em biocombustíveis!'
  }
];

let currentQ = 0;
let score = 0;
let answered = false;

function renderQuiz() {
  const container = document.getElementById('quizContent');
  if (currentQ >= questions.length) {
    container.innerHTML = `
      <div class="quiz-result">
        <h3>${score}/${questions.length}</h3>
        <p>${score === questions.length ? '🏆 Perfeito! Você é um expert em agronegócio!' : score >= 3 ? '🌱 Muito bem! Você conhece bastante sobre o agro!' : '📚 Bora estudar mais sobre o agronegócio? Vale muito a pena!'}</p>
        <button class="btn-primary" onclick="resetQuiz()">TENTAR NOVAMENTE</button>
      </div>
    `;
    return;
  }

  const q = questions[currentQ];
  answered = false;

  container.innerHTML = `
    <p class="quiz-question">${q.q}</p>
    <div class="quiz-options">
      ${q.options.map((opt, i) => `
        <button class="quiz-btn" onclick="answerQuiz(${i})">${opt}</button>
      `).join('')}
    </div>
    <div id="quizFeedback"></div>
    <div class="quiz-nav">
      <span class="quiz-progress">Pergunta ${currentQ + 1} de ${questions.length}</span>
      <button class="btn-primary" id="nextBtn" style="display:none" onclick="nextQuestion()">PRÓXIMA →</button>
    </div>
  `;
}

function answerQuiz(index) {
  if (answered) return;
  answered = true;
  const q = questions[currentQ];
  const buttons = document.querySelectorAll('.quiz-btn');

  buttons.forEach((btn, i) => {
    if (i === q.correct) btn.classList.add('correct');
    else if (i === index) btn.classList.add('wrong');
    btn.disabled = true;
  });

  if (index === q.correct) score++;

  document.getElementById('quizFeedback').innerHTML = `
    <div class="quiz-feedback">${index === q.correct ? '✅ ' : '❌ '} ${q.feedback}</div>
  `;

  document.getElementById('nextBtn').style.display = 'inline-block';
}

function nextQuestion() {
  currentQ++;
  renderQuiz();
}

function resetQuiz() {
  currentQ = 0;
  score = 0;
  answered = false;
  renderQuiz();
}

renderQuiz();

// ===== SCROLL ACTIVE NAV =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
  });
  navLinks.forEach(a => {
    a.classList.remove('active');
    if (a.getAttribute('href') === '#' + current) a.classList.add('active');
  });
});
