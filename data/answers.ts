import { projects, type Project } from "./projects";
import { profile, experience, courses, education, skills, recognition } from "./profile";

type Link = [string, string];
export type Answer = { title: string; body: string; links: Link[]; project?: Project };
type Example = { terms: string[]; answer: Answer };
const examples: Example[] = [];
const projectLink = (p: Project): Link => [p.title, "/projects/" + p.slug];

function words(s: string) {
  return [...new Set(s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")
    .replace(/full[- ]stack/g,"fullstack").replace(/machine learning/g,"ml")
    .replace(/artificial intelligence/g,"ai").split(/[^a-z0-9]+/)
    .filter(w => w.length > 1 && !/^(and|the|you|your|can|does|do|did|is|he|his|in|it|its|this|that|of|me|how|who|what|tell|more|about|show|for|where|has|have|to|at|with|which|are|was|thanoj|kumar|my|please|any|on)$/.test(w))
    .map(w=>w.replace(/^(project|skill|internship|award|certificate|achievement|app|application|tool|model|result|assistant|demo)s$/,"$1")))];
}
function add(answer: Answer,...samples:string[]) {
  for(const s of samples) examples.push({terms:words(s),answer});
}
const intro: Answer = {title:profile.name,body:profile.title+" based in "+profile.location+". At Manuscripts, I build school software and voice ordering features. At SRM University-AP, I studied financial forecasting",links:[["Experience","/#experience"],["Résumé",profile.resume]]};
add(intro,"hello hi hey introduction overview profile background location based live","why hire strengths fit recruiter summary");
add({title:"Résumé and CV",body:"Download a short résumé or open the longer CV for more detail",links:[["Résumé PDF",profile.resume],["CV PDF",profile.cv]]},"resume cv download pdf");
add({title:"Get in touch",body:profile.email,links:[["Email","mailto:"+profile.email],["LinkedIn",profile.linkedin],["GitHub",profile.github]]},"contact email reach connect linkedin github","available availability opportunities hiring jobs");
add({title:"Education",body:education.map(e=>e.course+" at "+e.school).join(" · "),links:[["Education","/#education"]]},"degree education college study studying studies university iit madras iiit ongole rgukt");
add({title:"Recognition",body:recognition.map(r=>r.event+" — "+r.result).join(" · "),links:[["Achievements","/#achievements"]]},"award achievement hackathons competitions recognition flipkart grid ideathon mumbaihacks");
add({title:"Certificates",body:courses.map(([org,title])=>org+" — "+title).join(" · "),links:[["Certificates","/#certificates"]]},"certificate certification certifications courses coursera training");
add({title:"Experience",body:experience.map(e=>e.position+" at "+e.company).join(" · "),links:[["Career timeline","/#experience"]]},"internship experience jobs career work history");
for(const job of experience) add({title:job.company,body:job.position+" · "+job.dates+". "+job.description,links:[[job.company,"/#"+job.id]]},job.company,job.id==="manuscripts"?"current role currently working voice ordering school assistant":"",job.position);
add({title:"Technical skills",body:skills.slice(0,4).map(s=>s[1]).join(" · "),links:[["All skills","/#skills"]]},"skill tech stack technologies languages frameworks tool programming");
function group(title:string,body:string,items:Project[],...samples:string[]){
  add({title,body,links:[...items.map(projectLink),["All projects","/projects"]]},...samples);
}
group("AI projects","Explore image classification, voice interaction and language processing",projects.filter(p=>p.preview==="accuracy"||p.category==="Voice AI"||p.category==="Natural language processing"),"ai project ml deep learning","ai engineer role");
group("Full-stack projects","Try the parking and hospital demos or explore how DigiPay handles campus purchases",projects.filter(p=>p.category.startsWith("Full-stack")),"fullstack project web app demo application","software engineer developer backend frontend");
group("Selected projects","Start with a computer vision experiment, an offline reporting prototype or an interactive scheduling demo",projects.filter(p=>["hospital","accuracy","field"].includes(p.demo||p.preview||"")),"project best featured portfolio built developed examples");
for(const p of projects){
  const answer:Answer={title:p.title,body:p.summary,project:p,links:[projectLink(p)]};
  if(p.repo) answer.links.push(["Source code",profile.github+"/"+p.repo]);
  add(answer,p.title,p.category+" "+p.title,p.tools.join(" "),p.summary);
  for(const [heading,body] of p.sections) add({...answer,body},heading+" "+body);
  if(p.preview==="accuracy") add({...answer,body:p.sections[1][1]},"accuracy result test score apple leaf classifier performance");
  if(p.slug==="redrvfl") add({...answer,body:experience[1].description},"srm research forecasting attention redrvfl financial time series");
}
for(const [area,items] of skills) add({title:area,body:items,links:[["Skills","/#skills"]]},items);

// TF-IDF nearest-neighbor retrieval over public project passages and example questions.
const idf = new Map<string,number>();
for(const {terms} of examples) for(const t of terms) idf.set(t,(idf.get(t)||0)+1);
for(const [t,n] of idf) idf.set(t,1+Math.log((1+examples.length)/(1+n)));
const weight=(t:string)=>(idf.get(t)||1)**2;
const norm=(terms:string[])=>Math.sqrt(terms.reduce((n,t)=>n+weight(t),0))||1;
const index=examples.map(e=>({...e,length:norm(e.terms)}));
const unknown:Answer={title:"I couldn’t confirm that",body:"Try asking about a specific project, internship or skill, or contact Thanoj directly",links:[["Contact","/#contact"]]};
export function answerFor(question:string,previous?:Project):Answer {
  const q=words(question);
  if(/\b(salary|compensation|phone|address|age|gpa|cgpa|birthday|password|stipend|notice period)\b/i.test(question)) return unknown;
  if(!q.length) return /who (is|are)|about (you|him|thanoj)/i.test(question)?intro:unknown;
  if(q.includes("project")){
    const tech = [...new Set(projects.flatMap(p=>p.tools))].find(tool=>words(tool).every(t=>q.includes(t)));
    if(tech){
      const matches=projects.filter(p=>p.tools.includes(tech));
      return {title:tech+" projects",body:"These case studies list "+tech+" in their technology stack",links:matches.map(projectLink)};
    }
  }
  if(q.includes("research") && !q.includes("internship")) {
    const p=projects.find(p=>p.slug==="redrvfl")!;
    return {title:p.title,body:experience[1].description,links:[projectLink(p),["Research guide","/#research"]],project:p};
  }
  if(previous && q.every(w=>/^(tech|stack|tool|used|built|using|code|source|github|details|work|works|result|accuracy|technologies|demo|link)$/.test(w))){
    const item=examples.find(e=>e.answer.project===previous)!.answer;
    if(q.some(w=>["code","github","source"].includes(w))) return {...item,body:previous.repo?"The project repository is linked below":"The portfolio includes a case study for this project. No public repository is listed"};
    if(q.includes("accuracy")||q.includes("result")) return previous.preview==="accuracy"?{...item,body:previous.sections[1][1]}:unknown;
    return {...item,body:q.some(w=>["details","works","work"].includes(w))?previous.sections[0][1]:previous.tools.join(" · ")};
  }
  if(q.includes("accuracy") && !previous && q.length===1) {
    const p=projects.find(p=>p.preview==="accuracy")!;
    return {title:p.title,body:p.sections[1][1],links:[projectLink(p)],project:p};
  }
  let best=0, result=unknown;
  const length=norm(q);
  for(const e of index){
    const score=q.reduce((n,t)=>n+(e.terms.includes(t)?weight(t):0),0)/(length*e.length);
    if(score>best){best=score;result=e.answer}
  }
  return best>=0.17?result:unknown;
}
