Object.assign(directVideos,{5:'QajyatL78uY',7:'vdNsPwOcGpo',8:'MQVv-Dm4G_A'});
const confirmedClassLectures={3:'nfwAjKa7_tA',4:'EKmYIm2y5xY',6:'6P-NlWxyEdk',9:'X0cwI9wKqCg',5:'QajyatL78uY',7:'vdNsPwOcGpo',8:'MQVv-Dm4G_A'};
link=function(i){return i<17&&confirmedClassLectures[i]?'https://www.youtube.com/watch?v='+confirmedClassLectures[i]:'#'};
const cleanClassLectures=()=>{const r=$('content');r.querySelectorAll('small').forEach(x=>{if(/preferred channel|search within|direct lecture|exact lecture|video button opens/i.test(x.textContent))x.remove()});r.querySelectorAll('a').forEach(a=>{if(/watch video|watch lecture|find chapter lecture/i.test(a.textContent)){if(a.getAttribute('href')==='#'||/\/search\?|\/results\?/.test(a.href))a.remove();else a.textContent='Watch chapter one-shot'}});r.querySelectorAll('p').forEach(x=>{if(x.textContent.trim()==='Your selected four-subject revision video.')x.textContent='Four-subject revision session.'})};
const classChapter=chapter;chapter=function(i){classChapter(i);if(!examRun)cleanClassLectures()};
const classSubject=subjectPage;subjectPage=function(i){classSubject(i);if(!examRun)cleanClassLectures()};
const classShow=show;show=function(p){classShow(p);if(!examRun)cleanClassLectures()};
cleanClassLectures();
Object.assign(confirmedClassLectures,{15:'DvOzCn-UIpA',16:'WK23IxCas4k'});
