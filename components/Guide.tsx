"use client";

import { useRef, useState } from "react";
import { answerFor, type Answer } from "@/data/answers";
import css from "./Guide.module.css";

const starters = ["AI projects", "Full-stack demos", "Research", "Internships", "Achievements", "Résumé & CV"];
export default function Guide() {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [open,setOpen] = useState(false);
  const [query,setQuery] = useState("");
  const [turn,setTurn] = useState<{question:string; answer:Answer}>();
  function ask(text:string){
    const question=text.trim();
    if(!question) return;
    setTurn({question,answer:answerFor(question,turn?.answer.project)});
    setQuery("");
    input.current?.focus();
    dialog.current?.scrollTo(0,0);
  }
  return <>
    <button className={css.launch} aria-haspopup="dialog" onClick={()=>{setOpen(true);dialog.current?.showModal()}}>Ask Thanoj</button>
    <dialog onClose={()=>setOpen(false)} className={css.panel} ref={dialog} aria-labelledby="guide-title"
      onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
      {open && <div className={css.inner}>
        <div className={css.row}><strong>Portfolio assistant</strong>
        <button onClick={()=>dialog.current?.close()}>Close</button></div>
        <h2 id="guide-title">Ask about my work</h2>
        <p>Answers come from this portfolio. Your questions stay in this browser</p>
        <form className={css.row} onSubmit={e=>{e.preventDefault();ask(query)}}>
          <input autoFocus aria-label="Ask a portfolio question" ref={input} value={query} maxLength={240} onChange={e=>setQuery(e.target.value)} placeholder="What did you build at Manuscripts?" />
          <button disabled={!query.trim()}>Ask</button>
        </form>
        <div role="status" aria-atomic="true">
          {turn && <div className={css.result}>
            <small>{turn.question}</small>
            <h3>{turn.answer.title}</h3>
            <p>{turn.answer.body}</p>
            <div className={css.links}>{turn.answer.links.map(([label,url])=><a key={url} href={url} onClick={()=>dialog.current?.close()}>{label}</a>)}</div>
          </div>}
        </div>
        <div className={css.suggestions}>
          {(turn?.answer.project?["Tools used","Source code","How it works"]:starters).map(t=><button key={t} onClick={()=>ask(t)}>{t}</button>)}
          {turn && <button onClick={()=>{setTurn(undefined);setQuery("");input.current?.focus()}}>Start over</button>}
        </div>
      </div>}
    </dialog>
  </>
}
