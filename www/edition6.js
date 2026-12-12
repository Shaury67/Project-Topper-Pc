Object.assign(directVideos,{1:'QNpVP82FmKY',7:'vdNsPwOcGpo',8:'MQVv-Dm4G_A',9:'p64eYOpJQvY'});
const prevResource6=resource;
resource=function(i,t){prevResource6(i,t);if(t==='notes'||t==='revision'){let a=document.createElement('a');a.className='btn green';a.href='Study PDFs/'+i+'-'+t+'.pdf';a.target='_blank';a.textContent='Open prepared PDF';$('content').querySelector('.actions').append(a)}};
const prevChapter6=chapter;
chapter=function(i){prevChapter6(i);if(examRun)return;let h=$('content').querySelector('.resourcegrid');if(h){h.insertAdjacentHTML('beforeend','<a class="btn green" target="_blank" href="Study PDFs/'+i+'-notes.pdf">Download notes PDF</a><a class="btn blue" target="_blank" href="Study PDFs/'+i+'-revision.pdf">Download revision PDF</a>')}};
