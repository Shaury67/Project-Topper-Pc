// PT-02, 16 December 2026 through 4 January 2027. Indices follow content.js.
(() => {
  const days = [
    [0,13], [3,15], [8], [1,12], [4,17], [7,19], [5,16], [2,11],
    [9,14], [6], [10,18], [20,'Finish any pending exercises'],
    ['Maths • Revise all three chapters and formulas','Take a Maths mock test and correct mistakes'],
    ['Science • Revise four chapters, diagrams and numericals','Take a Science mock test and correct mistakes'],
    ['SST • Review maps, dates and long answers','Take an SST mock test and correct mistakes'],
    ['English • Review all four lessons, grammar and writing','Take an English mock test and correct mistakes'],
    ['Hindi • Revise both lessons and take a short test','Sanskrit • Revise meanings and grammar and take a short test'],
    ['Revisit your weakest chapters','Redo missed mock questions without notes'],
    ['Recall formulas, definitions and important questions','Revise the subject of your first exam'],
    ['Review your first paper’s short notes','Recall difficult answers without starting new chapters']
  ];
  const key = (i,j) => 'pt02-dec26-'+i+'-'+j;
  const drawer = $('drawer');
  const button = document.createElement('button');
  button.className = 'soft';
  button.textContent = 'Study Plan';
  button.setAttribute('onclick',"menu(false);show('study-plan')");
  const anchor = drawer.querySelector('button[onclick*="sp-planner"]') || drawer.querySelector('h2');
  if (anchor) anchor.after(button);
  else drawer.append(button);

  const style = document.createElement('style');
  style.textContent = `
    .pt-plan{max-width:920px;margin:auto}
    .pt-plan h1{margin-top:0}
    .pt-plan h2{margin:26px 0 14px;font-size:21px}
    .pt-plan section{padding:18px 22px}
    .pt-plan .pt-today{border:2px solid #daa500}
    .pt-plan .pt-row,.pt-plan label{display:flex;align-items:center;gap:12px}
    .pt-plan label{flex:1;cursor:pointer;line-height:1.45}
    .pt-plan input{width:19px;height:19px;flex:none;margin:0}
    .pt-plan .pt-task{padding:10px 0;border-top:1px solid #938baf38}
    .pt-plan .pt-task:last-child{padding-bottom:0}
    .pt-plan input:checked+span{text-decoration:line-through;opacity:.7}
    .pt-plan .pt-row strong{margin-right:auto}
    .pt-plan button{padding:8px 13px;font-size:14px}
    .pt-plan .bar{margin:12px 0}
    .pt-plan .pt-summary{flex-wrap:wrap}
    @media print{.drawer,.pt10-splash{display:none!important}.pt-plan section{break-inside:avoid}}
  `;
  document.head.append(style);

  spPages['study-plan'] = function() {
    s.spPlanDone = s.spPlanDone || {};
    const now = new Date();
    const phases = {0:'Complete the syllabus',12:'Revision and mock tests',17:'Final preparation'};
    const cards = days.map((tasks,i)=>{
      const date = new Date(2026,11,16+i);
      const today = date.toDateString() === now.toDateString();
      const rows = tasks.map((task,j)=>{
        const lesson = typeof task === 'number';
        const title = lesson ? subject(task)+' · '+lessons[task].title : task;
        return `<div class="pt-row pt-task"><label><input type="checkbox" data-key="${key(i,j)}"
          ${lesson?'data-lesson':''} ${s.spPlanDone[key(i,j)]?'checked':''}><span>${esc(title)}</span></label>
          ${lesson?'<button class="soft" onclick="chapter('+task+')">Study</button>':''}</div>`;
      }).join('');
      return `${phases[i]?'<h2>'+phases[i]+'</h2>':''}
        <section class="${today?'pt-today':''}"><div class="pt-row">
        <strong>Day ${i+1} · ${date.toLocaleDateString('en-GB',{day:'numeric',month:'short'})}</strong>
        ${today?'<span class="pill">Today</span>':''}<small></small></div>${rows}</section>`;
    }).join('');
    render(`<div class="pt-plan"><section><div class="pt-row pt-summary">
      <strong class="tag">PT-02 · 16 Dec 2026 – 4 Jan 2027</strong>
      <button class="soft" id="pt-next">Next unfinished day</button></div>
      <h1>Study Plan</h1><b role="status"></b><div class="bar"><div class="fill"></div></div>
      Watch the one-shot, solve the NCERT exercises and revise before ticking a chapter. Recall yesterday’s topics each day.
      </section>${cards}</div>`);
    const root = document.querySelector('.pt-plan');
    const panels = [...root.querySelectorAll('section')].slice(1);
    function update(){
      let finished = 0;
      for (const panel of panels) {
        const total = panel.querySelectorAll('input').length;
        const count = panel.querySelectorAll('input:checked').length;
        panel.querySelector('small').textContent = count === total ? 'Complete ✓' : count+' / '+total;
        if(count === total) finished++;
      }
      const checked = root.querySelectorAll('input:checked').length;
      root.querySelector('b').textContent = root.querySelectorAll('[data-lesson]:checked').length+
        ' / 21 chapters · '+finished+' / 20 days';
      root.querySelector('.fill').style.width = 100*checked/root.querySelectorAll('input').length+'%';
      $('pt-next').disabled = finished === days.length;
    }
    $('pt-next').onclick = ()=>root.querySelector('input:not(:checked)')?.focus();
    root.onchange = ({target})=>{
      if (!target.matches('input[data-key]')) return;
      const id = target.dataset.key;
      s.spPlanDone[id] = target.checked;
      try { save(); } catch {
        target.checked = s.spPlanDone[id] = !target.checked;
        alert('Could not save this task. Check available storage.');
      }
      update();
    };
    update();
  };
})();