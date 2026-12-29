(() => {
const grid=document.getElementById('topicGrid');
const area=document.getElementById('exercise');
let current=null, answers={};
const letters=['A','B','C'];
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function renderTopics(){
  grid.innerHTML=EXERCISE_DATA.topics.map(t=>`
    <article class="topic-card">
      <h3>${esc(t.title)}</h3><p>${esc(t.desc)}</p>
      <div class="levels">
        ${[0,1,2].map((n)=>`<button class="button level-button" data-topic="${t.id}" data-level="${n}">Livello ${n+1}</button>`).join('')}
      </div>
    </article>`).join('');
  grid.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>start(b.dataset.topic,Number(b.dataset.level))));
}
function start(topicId,level){
  const topic=EXERCISE_DATA.topics.find(t=>t.id===topicId);
  current={topic,level,questions:topic.levels[level]};
  answers={};
  renderExercise(false);
  area.classList.remove('hidden');
  area.scrollIntoView({behavior:'smooth',block:'start'});
}
function renderExercise(done){
  const {topic,level,questions}=current;
  const count=Object.keys(answers).length;
  const score=questions.filter((q,i)=>answers[i]===q.correct).length;
  area.innerHTML=`
    <div class="exercise-top"><div><p class="eyebrow">ESERCIZIO GUIDATO · LIVELLO ${level+1}</p><h2>${esc(topic.title)}</h2><p>${esc(topic.desc)}</p></div><button class="button secondary" id="closeExercise">Torna agli argomenti</button></div>
    <div class="progress" aria-label="Progresso"><span style="width:${done?100:count/questions.length*100}%"></span></div>
    <p>${done?'Esercizio completato. Ecco la correzione.':`Domande completate: ${count} di ${questions.length}`}</p>
    ${done?`<div class="score">${score} / ${questions.length} risposte corrette</div><p>${score===questions.length?'Ottimo lavoro!':score>=3?'Buon lavoro: rivedi le spiegazioni delle risposte errate.':'Rileggi le regole e riprova con calma.'}</p>`:''}
    ${questions.map((q,i)=>`
      <section class="question">
        <h3>${i+1}. ${esc(q.q)}</h3>
        <div class="options">
          ${q.options.map((op,j)=>`<label class="option ${done?(j===q.correct?'correct':(answers[i]===j?'incorrect':'')):''}">
            <input type="radio" name="q${i}" value="${j}" ${answers[i]===j?'checked':''} ${done?'disabled':''}>
            <span><strong>${letters[j]}.</strong> ${esc(op)}</span>
          </label>`).join('')}
        </div>
        ${done?`<div class="feedback ${answers[i]===q.correct?'good':'bad'}"><strong>${answers[i]===q.correct?'Risposta corretta':'Risposta non corretta · Soluzione: '+letters[q.correct]+'. '+esc(q.options[q.correct])}</strong>${esc(q.rule)}</div>`:''}
      </section>`).join('')}
    <div class="actions">
      ${done?`<button class="button" id="retry">Ripeti questo esercizio</button><button class="button secondary" id="next">Livello successivo</button><button class="button secondary" id="print">Stampa scheda</button>`:`<button class="button" id="submit" ${count!==questions.length?'disabled':''}>Correggi esercizio</button><button class="button secondary" id="reset">Azzera risposte</button>`}
    </div>`;
  document.getElementById('closeExercise').addEventListener('click',()=>{area.classList.add('hidden');grid.scrollIntoView({behavior:'smooth'});});
  if(!done){
    area.querySelectorAll('input[type=radio]').forEach(input=>input.addEventListener('change',e=>{
      const idx=Number(e.target.name.slice(1));answers[idx]=Number(e.target.value);renderExercise(false);
      const target=area.querySelectorAll('.question')[idx];target.scrollIntoView({block:'nearest'});
    }));
    document.getElementById('submit').addEventListener('click',()=>renderExercise(true));
    document.getElementById('reset').addEventListener('click',()=>{answers={};renderExercise(false);});
  }else{
    document.getElementById('retry').addEventListener('click',()=>{answers={};renderExercise(false);});
    document.getElementById('next').addEventListener('click',()=>{
      if(level<2)start(topic.id,level+1);
      else {area.classList.add('hidden');grid.scrollIntoView({behavior:'smooth'});}
    });
    document.getElementById('print').addEventListener('click',()=>window.print());
  }
}
document.getElementById('printAll').addEventListener('click',()=>window.print());
renderTopics();
})();