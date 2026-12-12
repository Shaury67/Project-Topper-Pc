const chapterBeforeClean=chapter;
chapter=function(i){
chapterBeforeClean(i);
if(examRun||current!=='chapter')return;
const root=$('content'),grid=root.querySelector('.resourcegrid');
if(!grid)return;
root.querySelectorAll('.tabs').forEach(x=>x.remove());
grid.querySelectorAll('a').forEach(x=>{if(/download (notes|revision)/i.test(x.textContent))x.remove()});
grid.querySelectorAll('button').forEach(x=>{if(/detailed notes/i.test(x.textContent))x.textContent='Notes';if(/one-page revision/i.test(x.textContent))x.textContent='Revision PDF'});
const oldCards=[...root.querySelectorAll('section')].filter(x=>/^(?:[^\p{L}]*)(Chapter notes|Revision sheet)$/iu.test(x.querySelector('h2')?.textContent.trim()||''));
const parents=new Set(oldCards.map(x=>x.parentElement));oldCards.forEach(x=>x.remove());parents.forEach(x=>{if(x!==root&&!x.children.length)x.remove()});
const panel=document.createElement('section');panel.className='study-checklist';panel.innerHTML='<h2>Chapter study checklist</h2><p class="muted">Work through these steps at your own pace.</p><div class="study-steps">'+['Read the notes','Solve NCERT exercises','Review the revision sheet','Practise quick recall'].map((t,k)=>'<label><input type="checkbox" data-step="'+k+'"> '+t+'</label>').join('')+'</div>';
const key='projectTopperChecklist-'+i;let checked=[];try{checked=JSON.parse(localStorage.getItem(key)||'[]')}catch(e){}panel.querySelectorAll('input').forEach((x,k)=>{x.checked=!!checked[k];x.onchange=()=>{checked[k]=x.checked;localStorage.setItem(key,JSON.stringify(checked));updateChecklist()}});const bar=document.createElement('div');bar.innerHTML='<p class="muted" data-progress></p><div class="bar"><div class="fill"></div></div>';panel.append(bar);function updateChecklist(){let n=checked.filter(Boolean).length;bar.querySelector('[data-progress]').textContent=n+' of 4 steps complete';bar.querySelector('.fill').style.width=n*25+'%'}updateChecklist();
grid.closest('section').after(panel);
const recall=document.createElement('section');recall.innerHTML='<h2>Quick recall</h2><p class="muted">Try answering before flipping the card.</p><div id="deck"></div>';panel.after(recall);openFlash(i);
};
const resourceBeforeClean=resource;
resource=function(i,t){resourceBeforeClean(i,t);if(examRun||current!=='resource'||!['notes','revision'].includes(t))return;const root=$('content'),doc=root.querySelector('.printdoc');if(!doc)return;const actions=doc.querySelector('.actions');if(!actions)return;actions.querySelectorAll('a').forEach(a=>{if(a.href.includes('-'+t+'.pdf'))a.remove()});const a=document.createElement('a');a.className='btn green';a.href='Study PDFs/'+i+'-'+t+'.pdf';a.download=lessons[i].title+' - '+t+'.pdf';a.textContent=t==='notes'?'Download notes PDF':'Download revision PDF';actions.append(a);const heading=doc.querySelector('h2');if(heading)heading.textContent=t==='notes'?'Notes':'Revision PDF';const frame=document.createElement('iframe');frame.title=t==='notes'?'Notes PDF':'Revision PDF';frame.src=a.getAttribute('href');frame.style.cssText='width:100%;height:80vh;border:1px solid #e9e4d8;border-radius:12px;margin:14px 0';heading?.after(frame);};
const cleanChapterStyle=document.createElement('style');cleanChapterStyle.textContent='.study-steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px}.study-steps label{display:flex;align-items:center;gap:9px;padding:14px;background:#fff9df;border-radius:12px}.study-checklist .bar{margin-top:8px}';document.head.append(cleanChapterStyle);