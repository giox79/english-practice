(() => {
const grid = document.getElementById('topicGrid');
const area = document.getElementById('exercise');
const filterButtons = document.querySelectorAll('.filter-chip');
let current = null, answers = {};
let spellingState = null;
let mixedState = null;
let activeFilter = 'all';

const CATEGORY_MAP = {
  'past-simple': 'past',
  'past-continuous': 'past',
  'past-contrast': 'past',
  'when-while': 'past',
  'past-simple-vs-continuous-visual': 'past',
  'present-simple': 'present',
  'present-continuous': 'present',
  'present-simple-vs-continuous': 'present',
  'comparatives': 'grammar',
  'superlatives': 'grammar',
  'should': 'grammar',
  'must': 'grammar',
  'going-to': 'grammar',
  'relatives': 'grammar',
  'jobs-and-professions': 'extra',
  'find-the-error': 'extra'
};

const JOB_WORDS = [
  {word:'factory worker',clue:'This person helps make products in a factory.'},
  {word:'plumber',clue:'This person repairs water pipes, taps and toilets.'},
  {word:'doctor',clue:'This person examines patients and treats illnesses.'},
  {word:'police officer',clue:'This person protects the public and investigates crimes.'},
  {word:'scientist',clue:'This person carries out experiments and scientific research.'},
  {word:'firefighter',clue:'This person puts out fires and rescues people.'},
  {word:'lawyer',clue:'This person gives legal advice and can represent clients in court.'},
  {word:'journalist',clue:'This person writes news stories and interviews people.'},
  {word:'engineer',clue:'This person designs machines, bridges or technical systems.'},
  {word:'hairdresser',clue:'This person cuts and styles people’s hair.'},
  {word:'waiter',clue:'A man who serves food and drinks in a restaurant.'},
  {word:'waitress',clue:'A woman who serves food and drinks in a restaurant.'},
  {word:'office worker',clue:'This person works at a desk and deals with documents and emails.'}
];

const letters = ['A', 'B', 'C'];
const RESULTS_KEY = 'englishPracticeResultsV1';

function getResults() {
  try { return JSON.parse(localStorage.getItem(RESULTS_KEY) || '[]'); } catch (e) { return []; }
}

function getBestScore(topicTitle, levelNumber) {
  const matching = getResults().filter(r => r.topic === topicTitle && r.level === levelNumber);
  if (!matching.length) return null;
  return matching.reduce((best, r) => (r.correct > best.correct ? r : best), matching[0]);
}

function saveResult() {
  const errors = current.questions.length - current.questions.filter((q, i) => answers[i] === q.correct).length;
  const results = getResults();
  results.push({
    topic: current.topic.title,
    level: current.level + 1,
    total: current.questions.length,
    errors,
    correct: current.questions.length - errors,
    date: new Date().toLocaleString('it-IT')
  });
  try { localStorage.setItem(RESULTS_KEY, JSON.stringify(results)); } catch (e) {}
  renderTopics();
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function shuffleQuestionOptions(questions) {
  return questions.map(q => {
    const indexed = q.options.map((text, idx) => ({text, isCorrect: idx === q.correct}));
    const shuffled = shuffleArray(indexed);
    return {
      ...q,
      options: shuffled.map(x => x.text),
      correct: shuffled.findIndex(x => x.isCorrect)
    };
  });
}

function scrambleWord(word) {
  const lettersOnly = word.split('');
  if (lettersOnly.length <= 1) return word.toUpperCase();
  let scrambled = word;
  let attempts = 0;
  while (scrambled === word && attempts < 10) {
    scrambled = shuffleArray(lettersOnly).join('');
    attempts++;
  }
  return scrambled.split('').join(' ').toUpperCase();
}

function renderResultsReport() {
  const results = getResults();
  const tests = results.length;
  const errors = results.reduce((n, r) => n + r.errors, 0);
  const correct = results.reduce((n, r) => n + r.correct, 0);
  const total = results.reduce((n, r) => n + r.total, 0);
  return `<section id="resultsReport" class="results-report">
    <h2>Riepilogo dei risultati</h2>
    <div class="report-stats">
      <div><strong>${tests}</strong><span>Test svolti</span></div>
      <div><strong>${errors}</strong><span>Errori commessi</span></div>
      <div><strong>${correct}</strong><span>Risposte corrette</span></div>
      <div><strong>${total}</strong><span>Domande totali</span></div>
    </div>
    <h3>Dettaglio dei test</h3>
    ${results.length ? `<table><thead><tr><th>Data</th><th>Argomento</th><th>Livello</th><th>Corrette</th><th>Errori</th></tr></thead><tbody>${results.map(r => `<tr><td>${esc(r.date)}</td><td>${esc(r.topic)}</td><td>${r.level}</td><td>${r.correct}/${r.total}</td><td>${r.errors}</td></tr>`).join('')}</tbody></table>` : '<p>Nessun test completato.</p>'}
    <p class="report-footnote">Riepilogo registrato su questo dispositivo e browser.</p>
  </section>`;
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

function renderTopics() {
  const list = EXERCISE_DATA.topics.filter(t => activeFilter === 'all' || CATEGORY_MAP[t.id] === activeFilter);
  grid.innerHTML = list.map(t => {
    const isNew = t.id === 'past-simple-vs-continuous-visual';
    return `<article class="topic-card ${isNew ? 'is-new' : ''}">
      <h3>${esc(t.title)} ${isNew ? '<span class="badge-new">Nuovo</span>' : ''}</h3>
      <p>${esc(t.desc)}</p>
      <div class="levels">
        ${[0, 1, 2].map(n => {
          const best = getBestScore(t.title, n + 1);
          const cls = best ? (best.correct === best.total ? 'done-perfect' : 'done-good') : '';
          const badge = best ? `<span class="level-badge">${best.correct === best.total ? '✓ ' : ''}${best.correct}/${best.total}</span>` : '';
          return `<button class="button level-button ${cls}" data-topic="${t.id}" data-level="${n}"><span>Livello ${n + 1}</span>${badge}</button>`;
        }).join('')}
      </div>
      ${t.id === 'jobs-and-professions' ? '<button class="button secondary spelling-launch extra-launch" type="button">Allenamento spelling: scrivi le professioni</button>' : ''}
      ${t.id === 'find-the-error' ? '<button class="button secondary extra-launch" data-mixed-errors="true" type="button">Sfida: Frasi corrette o sbagliate?</button>' : ''}
    </article>`;
  }).join('');

  grid.querySelectorAll('button[data-topic]').forEach(b =>
    b.addEventListener('click', () => start(b.dataset.topic, Number(b.dataset.level)))
  );
  const mixedButton = grid.querySelector('[data-mixed-errors]');
  if (mixedButton) mixedButton.addEventListener('click', () => startMixedErrors());
  const spellingButton = grid.querySelector('.spelling-launch');
  if (spellingButton) spellingButton.addEventListener('click', () => startSpelling(0, JOB_WORDS));
}

function start(topicId, level) {
  const topic = EXERCISE_DATA.topics.find(t => t.id === topicId);
  current = {topic, level, questions: shuffleQuestionOptions(topic.levels[level])};
  answers = {};
  renderExercise(false);
  area.classList.remove('hidden');
  area.scrollIntoView({behavior:'smooth', block:'start'});
}

function normalizeWord(value) {
  return String(value || '').trim().toLowerCase().replace(/\s+/g, ' ');
}

function wordPrompt(word, stage) {
  if (stage === 0) {
    return word.split(' ').map(part => part.split('').map((ch, i) => i === 0 || i === part.length - 1 ? ch : '_').join(' ')).join('   /   ');
  }
  if (stage === 1) {
    return word.split(' ').map(part => scrambleWord(part)).join('   /   ');
  }
  return word.clue;
}

function startSpelling(stage, words) {
  spellingState = {stage, words: words.map(x => ({...x})), values: {}, checked: false, wrong: []};
  renderSpelling();
  area.classList.remove('hidden');
  area.scrollIntoView({behavior:'smooth', block:'start'});
}

function renderSpelling() {
  const st = spellingState;
  const stageNames = ['Completa le lettere mancanti', 'Riordina le lettere', 'Scrivi la professione'];
  const wrongCount = st.wrong.length;
  area.innerHTML = `<div class="exercise-top"><div><p class="eyebrow">SPELLING TRAINER · PROFESSIONI</p><h2>${stageNames[st.stage]}</h2><p>${st.stage === 0 ? 'Completa la parola: sono visibili la prima e l’ultima lettera.' : st.stage === 1 ? 'Le lettere di ogni parola sono mescolate. Ricostruisci la professione.' : 'Leggi la descrizione e scrivi la professione completa.'}</p></div><button class="button secondary" id="closeSpelling">Torna agli argomenti</button></div>
  <div class="progress"><span style="width:${st.checked ? 100 : 0}%"></span></div><p>${st.words.length} professioni da esercitare</p>
  ${st.words.map((w, i) => `<section class="question spelling-question"><h3>${i + 1}. ${esc(st.stage === 2 ? w.clue : wordPrompt(w.word, st.stage))}</h3><label class="spelling-label" for="spell${i}">Scrivi la professione in inglese</label><input class="spelling-input" id="spell${i}" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Scrivi qui..." value="${esc(st.values[i] || '')}" ${st.checked ? 'disabled' : ''}>${st.checked ? `<div class="feedback ${normalizeWord(st.values[i]) === w.word ? 'good' : 'bad'}"><strong>${normalizeWord(st.values[i]) === w.word ? 'Corretto!' : 'Da correggere: ' + esc(w.word)}</strong>${normalizeWord(st.values[i]) === w.word ? 'Ottimo: hai scritto correttamente la professione.' : 'Osserva bene la sequenza delle lettere e prova a riscriverla.'}</div>` : ''}</section>`).join('')}
  <div class="actions">${st.checked ? `<div class="score">${st.words.length - wrongCount} / ${st.words.length} corrette</div><button class="button" id="retryWrong" ${wrongCount ? '' : 'disabled'}>Riprova le ${wrongCount} parole sbagliate</button>${st.stage < 2 ? '<button class="button secondary" id="nextSpelling">Passa alla fase successiva</button>' : '<button class="button secondary" id="finishSpelling">Termina allenamento</button>'}<button class="button secondary" id="printSpelling">Stampa risultato</button>` : `<button class="button" id="checkSpelling">Correggi risposte</button><button class="button secondary" id="clearSpelling">Azzera risposte</button>`}</div>`;

  document.getElementById('closeSpelling').addEventListener('click', () => { area.classList.add('hidden'); grid.scrollIntoView({behavior:'smooth'}); });
  if (!st.checked) {
    st.words.forEach((_, i) => document.getElementById('spell' + i).addEventListener('input', e => st.values[i] = e.target.value));
    document.getElementById('checkSpelling').addEventListener('click', () => {
      st.words.forEach((w, i) => { if (normalizeWord(st.values[i]) !== w.word) st.wrong.push(w); });
      st.checked = true;
      const results = getResults();
      results.push({topic:'Spelling Trainer – Professioni (' + stageNames[st.stage] + ')', level: st.stage + 1, total: st.words.length, errors: st.wrong.length, correct: st.words.length - st.wrong.length, date: new Date().toLocaleString('it-IT')});
      try { localStorage.setItem(RESULTS_KEY, JSON.stringify(results)); } catch (e) {}
      renderSpelling();
      area.scrollIntoView({behavior:'smooth', block:'start'});
    });
    document.getElementById('clearSpelling').addEventListener('click', () => { st.values = {}; renderSpelling(); });
  } else {
    document.getElementById('retryWrong').addEventListener('click', () => { if (st.wrong.length) startSpelling(st.stage, st.wrong); });
    const next = document.getElementById('nextSpelling');
    if (next) next.addEventListener('click', () => startSpelling(st.stage + 1, JOB_WORDS));
    const finish = document.getElementById('finishSpelling');
    if (finish) finish.addEventListener('click', () => { area.classList.add('hidden'); grid.scrollIntoView({behavior:'smooth'}); });
    document.getElementById('printSpelling').addEventListener('click', () => { document.body.classList.add('printing-spelling'); window.print(); });
  }
}

const MIXED_ERROR_LEVELS = [
  [
    {sentence:'Did you watch the film yesterday?',correct:true,rule:'Past Simple – domanda: DID + soggetto + verbo alla forma base. “Watch” è già alla forma base.'},
    {sentence:'She didn’t went to school on Monday.',correct:false,fix:'She didn’t go to school on Monday.',rule:'Past Simple – negativa: DIDN’T + verbo alla forma base. Dopo didn’t non si usa il passato “went”, ma “go”.'},
    {sentence:'Does Marco play basketball?',correct:true,rule:'Present Simple – domanda: con he/she/it si usa DOES + verbo alla forma base. “Play” non prende -s.'},
    {sentence:'My friends doesn’t like maths.',correct:false,fix:'My friends don’t like maths.',rule:'Present Simple – negativa: con un soggetto plurale si usa DON’T. DOESN’T si usa con he/she/it.'},
    {sentence:'Did Anna see the teacher?',correct:true,rule:'Past Simple – domanda: DID + soggetto + forma base. “See” è la forma base; “saw” si usa nelle affermative al passato.'}
  ],
  [
    {sentence:'He doesn’t work on Sundays.',correct:true,rule:'Present Simple – negativa: DOESN’T + verbo alla forma base. “Work” è corretto: la -s non si aggiunge dopo doesn’t.'},
    {sentence:'Where did they played football?',correct:false,fix:'Where did they play football?',rule:'Past Simple – domanda: DID + soggetto + verbo alla forma base. Dopo did non si usa “played”.'},
    {sentence:'Do your sister like music?',correct:false,fix:'Does your sister like music?',rule:'Present Simple – domanda: “your sister” equivale a she, quindi si usa DOES. Il verbo resta alla forma base: like.'},
    {sentence:'I didn’t see him yesterday.',correct:true,rule:'Past Simple – negativa: DIDN’T + forma base. “See” è corretto anche se è un verbo irregolare; non si usa “saw”.'},
    {sentence:'Does he goes to the gym?',correct:false,fix:'Does he go to the gym?',rule:'Present Simple – domanda: dopo DOES il verbo è sempre alla forma base. La -s è già contenuta in does, quindi si scrive “go”.'}
  ],
  [
    {sentence:'Did your friend buy a new phone?',correct:true,rule:'Past Simple – domanda: DID + soggetto + forma base. “Buy” è corretto; “bought” si usa nella frase affermativa.'},
    {sentence:'She don’t understand the question.',correct:false,fix:'She doesn’t understand the question.',rule:'Present Simple – negativa: con she si usa DOESN’T + forma base. “Don’t” si usa con I/you/we/they.'},
    {sentence:'Why didn’t you call me?',correct:true,rule:'Past Simple – domanda negativa: DIDN’T + soggetto + forma base. “Call” è corretto e non va trasformato in “called”.'},
    {sentence:'Does the students study English?',correct:false,fix:'Do the students study English?',rule:'Present Simple – domanda: “the students” è plurale, quindi si usa DO, non DOES. Il verbo resta alla forma base.'},
    {sentence:'He didn’t have breakfast this morning.',correct:true,rule:'Past Simple – negativa: DIDN’T + forma base. “Have” è corretto; non si usa “had” dopo didn’t.'}
  ]
];

function startMixedErrors() {
  mixedState = {level: 0, answers: {}, done: false};
  renderMixedErrors();
  area.classList.remove('hidden');
  area.scrollIntoView({behavior:'smooth', block:'start'});
}

function renderMixedErrors() {
  const st = mixedState;
  const qs = MIXED_ERROR_LEVELS[st.level];
  const count = Object.keys(st.answers).length;
  const score = qs.filter((q, i) => st.answers[i] === String(q.correct)).length;
  const opts = [['true', 'La frase è corretta'], ['false', 'La frase contiene un errore']];
  area.innerHTML = `<div class="exercise-top"><div><p class="eyebrow">OSSERVA E RAGIONA · LIVELLO ${st.level + 1}</p><h2>Frasi corrette o sbagliate?</h2><p>Alcune frasi sono corrette, altre contengono un errore. Per ogni frase decidi se è corretta oppure no. Non tutte devono essere corrette!</p></div><button class="button secondary" id="closeMixed">Torna agli argomenti</button></div>
  <div class="progress"><span style="width:${st.done ? 100 : count / qs.length * 100}%"></span></div><p>${st.done ? 'Esercizio completato. Leggi con attenzione le regole.' : `Frasi esaminate: ${count} di ${qs.length}`}</p>
  ${st.done ? `<div class="score">${score} / ${qs.length} risposte corrette</div>${renderResultsReport()}` : ''}
  ${qs.map((q, i) => `<section class="question"><h3>${i + 1}. “${esc(q.sentence)}”</h3><div class="options">${opts.map(([v, label]) => `<label class="option ${st.done ? (String(q.correct) === v ? 'correct' : (st.answers[i] === v ? 'incorrect' : '')) : ''}"><input type="radio" name="m${i}" value="${v}" ${st.answers[i] === v ? 'checked' : ''} ${st.done ? 'disabled' : ''}><span>${label}</span></label>`).join('')}</div>${st.done ? `<div class="feedback ${st.answers[i] === String(q.correct) ? 'good' : 'bad'}"><strong>${q.correct ? 'La frase è corretta.' : 'La frase contiene un errore.'}</strong>${!q.correct ? `<p>Correzione: <strong>${esc(q.fix)}</strong></p>` : ''}<p><strong>Regola:</strong> ${esc(q.rule)}</p></div>` : ''}</section>`).join('')}
  <div class="actions">${st.done ? `<button class="button" id="retryMixed">Ripeti il livello</button><button class="button secondary" id="nextMixed" ${st.level === 2 ? 'disabled' : ''}>Livello successivo</button><button class="button secondary" id="printMixed">Stampa esito</button>` : `<button class="button" id="submitMixed" ${count !== qs.length ? 'disabled' : ''}>Consegna e leggi le soluzioni</button><button class="button secondary" id="resetMixed">Azzera risposte</button>`}</div>`;

  document.getElementById('closeMixed').addEventListener('click', () => { area.classList.add('hidden'); grid.scrollIntoView({behavior:'smooth'}); });
  if (!st.done) {
    area.querySelectorAll('input[type=radio]').forEach(el => el.addEventListener('change', e => {
      st.answers[Number(e.target.name.slice(1))] = e.target.value;
      renderMixedErrors();
    }));
    document.getElementById('submitMixed').addEventListener('click', () => {
      st.done = true;
      const errors = qs.filter((q, i) => st.answers[i] !== String(q.correct)).length;
      const rs = getResults();
      rs.push({topic:'Trova l’errore – frasi corrette e scorrette', level: st.level + 1, total: qs.length, errors, correct: qs.length - errors, date: new Date().toLocaleString('it-IT')});
      try { localStorage.setItem(RESULTS_KEY, JSON.stringify(rs)); } catch (e) {}
      renderMixedErrors();
      area.scrollIntoView({behavior:'smooth', block:'start'});
    });
    document.getElementById('resetMixed').addEventListener('click', () => { st.answers = {}; renderMixedErrors(); });
  } else {
    document.getElementById('retryMixed').addEventListener('click', () => { st.answers = {}; st.done = false; renderMixedErrors(); });
    document.getElementById('nextMixed').addEventListener('click', () => { if (st.level < 2) { st.level++; st.answers = {}; st.done = false; renderMixedErrors(); } });
    document.getElementById('printMixed').addEventListener('click', () => { document.body.classList.add('printing-results'); window.print(); });
  }
}

function renderExercise(done) {
  const {topic, level, questions} = current;
  const count = Object.keys(answers).length;
  const score = questions.filter((q, i) => answers[i] === q.correct).length;
  area.innerHTML = `
    <div class="exercise-top"><div><p class="eyebrow">ESERCIZIO GUIDATO · LIVELLO ${level + 1}</p><h2>${esc(topic.title)}</h2><p>${esc(topic.desc)}</p></div><button class="button secondary" id="closeExercise">Torna agli argomenti</button></div>
    <div class="progress" aria-label="Progresso"><span style="width:${done ? 100 : count / questions.length * 100}%"></span></div>
    <p>${done ? 'Esercizio completato. Ecco la correzione.' : `Domande completate: ${count} di ${questions.length}`}</p>
    ${done ? `<div class="score">${score} / ${questions.length} risposte corrette</div><p>${score === questions.length ? 'Ottimo lavoro!' : score >= 3 ? 'Buon lavoro: rivedi le spiegazioni delle risposte errate.' : 'Rileggi le regole e riprova con calma.'}</p>${renderResultsReport()}` : ''}
    ${questions.map((q, i) => `
      <section class="question">
        <h3>${i + 1}. ${esc(q.q)}</h3>
        <div class="options">
          ${q.options.map((op, j) => `<label class="option ${done ? (j === q.correct ? 'correct' : (answers[i] === j ? 'incorrect' : '')) : ''}">
            <input type="radio" name="q${i}" value="${j}" ${answers[i] === j ? 'checked' : ''} ${done ? 'disabled' : ''}>
            <span><strong>${letters[j]}.</strong> ${esc(op)}</span>
          </label>`).join('')}
        </div>
        ${done ? `<div class="feedback ${answers[i] === q.correct ? 'good' : 'bad'}"><strong>${answers[i] === q.correct ? 'Risposta corretta' : 'Risposta non corretta · Soluzione: ' + letters[q.correct] + '. ' + esc(q.options[q.correct])}</strong>${esc(q.rule)}</div>` : ''}
      </section>`).join('')}
    <div class="actions">
      ${done ? `<button class="button" id="retry">Ripeti questo esercizio</button><button class="button secondary" id="next" ${level >= 2 ? 'disabled' : ''}>Livello successivo</button><button class="button secondary" id="print">Stampa esito</button>` : `<button class="button" id="submit" ${count !== questions.length ? 'disabled' : ''}>Correggi esercizio</button><button class="button secondary" id="reset">Azzera risposte</button>`}
    </div>`;

  document.getElementById('closeExercise').addEventListener('click', () => { area.classList.add('hidden'); grid.scrollIntoView({behavior:'smooth'}); });
  if (!done) {
    area.querySelectorAll('input[type=radio]').forEach(input => input.addEventListener('change', e => {
      const idx = Number(e.target.name.slice(1));
      answers[idx] = Number(e.target.value);
      renderExercise(false);
      const target = area.querySelectorAll('.question')[idx];
      if (target) target.scrollIntoView({block:'nearest'});
    }));
    document.getElementById('submit').addEventListener('click', () => {
      saveResult();
      renderExercise(true);
      area.scrollIntoView({behavior:'smooth', block:'start'});
    });
    document.getElementById('reset').addEventListener('click', () => { answers = {}; renderExercise(false); });
  } else {
    document.getElementById('retry').addEventListener('click', () => start(topic.id, level));
    document.getElementById('next').addEventListener('click', () => {
      if (level < 2) start(topic.id, level + 1);
      else { area.classList.add('hidden'); grid.scrollIntoView({behavior:'smooth'}); }
    });
    document.getElementById('print').addEventListener('click', () => { document.body.classList.add('printing-results'); window.print(); });
  }
}

filterButtons.forEach(btn => btn.addEventListener('click', () => {
  filterButtons.forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  activeFilter = btn.dataset.filter;
  renderTopics();
}));

document.getElementById('clearHistory').addEventListener('click', () => {
  if (confirm('Vuoi davvero azzerare tutta la cronologia e i punteggi salvati su questo dispositivo?')) {
    try { localStorage.removeItem(RESULTS_KEY); } catch (e) {}
    renderTopics();
  }
});

document.getElementById('printAll').addEventListener('click', () => window.print());
renderTopics();
})();
window.addEventListener('afterprint', () => {
  document.body.classList.remove('printing-results');
  document.body.classList.remove('printing-spelling');
});
