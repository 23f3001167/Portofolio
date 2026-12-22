const projects = [
  {
    title:'FieldSathi AI', art:'field', repo:'FieldSathi_AI',
    tools:['FastAPI','React','PostgreSQL','Docker'],
    summary:'An offline field reporting tool that flags disagreements between voice notes, photos and work orders.',
    details:[
      'A field visit can end before a worker gets a signal. Our EY Techathon team built a prototype that captures evidence on site and lets a supervisor review it later.',
      'In a simulated solar survey, the system compares the work order with what the worker records. It highlights contradictions and keeps the original evidence alongside the supervisor’s decision.'
    ]
  },
  {
    title:'Graduate Robot', art:'voice', repo:'manuscripts-robot',
    tools:['React','Three.js','Groq'],
    summary:'A 3D voice assistant that listens, replies and moves its mouth in sync with speech.',
    details:[
      'I wanted a spoken conversation to feel continuous. The assistant switches from listening to speaking and turns the microphone back on when the response ends.',
      'The character uses a timed sequence of mouth shapes for sounds such as “ah” and “oo”. The animation follows the sounds in the reply, so two words spoken at the same volume can look different.'
    ]
  },
  {
    title:'DigiPay', art:'pay',
    tools:['Flask','SQLAlchemy','SQLite'],
    summary:'A campus wallet that lets students pay at school shops without carrying a phone.',
    details:[
      'I built DigiPay around a school rule that keeps phones out of the classroom. Students can present a code at the counter while parents manage their balance.',
      'Shopkeepers record purchases, parents review transactions and school administrators reconcile balances. Each role has its own dashboard and permissions.'
    ]
  },
  {
    title:'Apple Leaf Classifier', art:'leaf', repo:'apple-leaf-disease-classification',
    tools:['TensorFlow','MobileNetV2','Grad-CAM'],
    summary:'A computer vision model that distinguishes healthy apple leaves from rust and scab.',
    details:[
      'I compared a custom CNN with frozen and fine-tuned MobileNetV2 models on a dataset of 1,730 images. I used Grad-CAM to see which parts of each leaf influenced a prediction.',
      'The exported fine-tuned model correctly classified 243 of 260 test images (93.46%). An earlier report records a separate 91.15% result. The repository documents both runs.'
    ]
  },
  {
    title:'Smart MCQ Solver', art:'mcq', repo:'DL-PROJECT',
    tools:['Python','Transformers','FAISS'],
    summary:'An NLP pipeline that ranks five possible answers and returns the three most likely choices.',
    details:[
      'For my IIT Madras deep learning project, I started with word overlap and Word2Vec similarity, then explored dense embeddings, cross-encoder reranking and retrieval-augmented generation.',
      'I evaluated the ordering with MAP@3. This rewards the model for putting the correct answer first, while still giving partial credit for second or third place.'
    ]
  },
  {
    title:'Forecasting with RedRVFL', art:'series',
    tools:['Python','LSTM','Ridge regression'],
    summary:'A research proposal for combining raw financial observations with learned time-series features.',
    details:[
      'At SRM University-AP, I explored how recurrent random vector functional link networks forecast time series. The direct input connection preserves the original observations alongside features from recurrent layers.',
      'I proposed an attention mechanism to weight both sets of features before ridge regression. The next experiment is to compare this approach against the original model on identical time splits.'
    ]
  }
];
const $=s=>document.querySelector(s);
const dialog=$('dialog');
const tags=p=>'<div class="tags">'+p.tools.map(t=>'<span>'+t+'</span>').join('')+'</div>';
const art=p=>'<img alt="" width="840" height="500" src="images/'+p.art+'.svg">';
function showProject(p){
  const link=p.repo ? '<a class="button primary" target="_blank" rel="noopener" href="https://github.com/23f3001167/'+p.repo+'">View on GitHub <svg><use href="#upRight"/></svg></a>' : '';
  $('#story').innerHTML=art(p)+'<div class="details"><h2 id="project-title">'+p.title+'</h2>'+tags(p)+p.details.map(s=>'<p>'+s+'</p>').join('')+link+'</div>';
  dialog.showModal();
  dialog.scrollTop=0;
}
projects.forEach((p,i)=>{
  const card=document.createElement('button');
  card.className='card';
  card.hidden=i>=3;
  card.setAttribute('aria-haspopup','dialog');
  card.innerHTML='<div class="art">'+art(p)+'</div><strong>'+p.title+'<svg><use href="#upRight"/></svg></strong><p>'+p.summary+'</p>'+tags(p);
  card.onclick=()=>showProject(p);
  $('#grid').append(card);
});
$('#close').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
const more=$('#more');
more.onclick=()=>{
  const open=more.getAttribute('aria-expanded')==='true';
  more.setAttribute('aria-expanded',String(!open));
  more.firstChild.textContent=open?'View all projects ':'Show fewer ';
  document.querySelectorAll('.card:nth-child(n+4)').forEach(el=>el.hidden=open);
  if(!open) document.querySelector('.card:nth-child(4)').scrollIntoView({block:innerWidth < 790 ? 'center' : 'nearest'});
};
const theme=$('#theme');
const root=document.documentElement;
theme.setAttribute('aria-pressed',root.classList.contains('night'));
theme.onclick=()=>{
  const dark=root.classList.toggle('night');
  theme.setAttribute('aria-pressed',dark);
  try{localStorage.setItem('tk-theme',dark?'dark':'light')}catch{}
};
const nav=$('nav'),menu=$('#menu');
function toggle(open){
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',open);
}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}
});
const links=[...nav.querySelectorAll('a')];
const sections=links.map(a=>$(a.hash));
function updateNav(){
  let active=0;
  sections.forEach((section,i)=>{if(section.getBoundingClientRect().top<=120)active=i});
  if(innerHeight+scrollY>=document.body.scrollHeight-3)active=links.length-1;
  links.forEach((a,i)=>i===active?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
}
window.addEventListener('scroll',updateNav,{passive:true});
updateNav();
