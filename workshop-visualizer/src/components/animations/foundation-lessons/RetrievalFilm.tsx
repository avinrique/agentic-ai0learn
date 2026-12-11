'use client';
import { useState } from 'react';
import { CheckEvidence, ChunkGuide, SearchByMeaning } from './PassageLab';
import { ragExamples } from './companyReports';
import guide from '@/app/foundations/company-guide.json';
import LessonFilm, { ModelPath, scene, Switches } from './LessonFilm';

const steps=[
  scene('Ask about a private company.', 'The customer wants to know how Cedar Works operates. The model has received only the question, so it has no source for this company’s process.'),
  scene('Give the chat an order guide.', 'Attach the company PDF. The app can now search it when the customer asks a question.'),
  scene('How do you search a PDF one piece at a time?', 'The app splits each page into searchable passages called chunks. Keeping the source page with each chunk lets the answer cite it later.'),
  scene('Find the passage that matters.', 'The app retrieves the relevant passage. Follow the highlight from the guide to the excerpt included in the request.'),
  scene('The same model can now answer.', 'The app sends the question and the excerpt together. The LLM writes the reply using the facts in that excerpt.'),
  scene('What if the customer uses different words?', 'Switch from “approve” to “give the go-ahead” and try both search methods. The meaning match is a prepared example of semantic retrieval.'),
  scene('Try a different company question.', 'Retrieval-augmented generation gives the model access to a knowledge base at answer time. Check the cited page, then try asking about a fee the guide never mentions.'),
  scene('Which company document answers this?', 'Keep the same model and switch the question. Retrieval selects a different company document for sales, vacation policy, or the product launch.'),
  scene('Did retrieval or the reply go wrong?', 'First check whether the passage answers the question. Then check every claim in the reply against that passage.'),
];
const guidePath='/foundations/cedar-works-order-guide.pdf';
const questions=[
  {label:'Desk order',question:'What happens after I order a desk from Cedar Works?',terms:['drawing','approve'],answer:'Cedar Works sends you a drawing first. Once you approve it, they build your desk.'},
  {label:'Delivery date',question:'How will I find out my delivery date?',terms:['emails','date'],answer:'The delivery team emails you to arrange a date.'},
  {label:'Before packing',question:'What happens before my desk is packed?',terms:['check','packing'],answer:'They check your finished desk before packing it.'},
  {label:'Delivery fee',question:'What is the delivery fee?',terms:['fee','charge'],answer:''},
];
// This workshop uses prepared keyword queries over the actual companion PDF text.
const passages=guide.pages.flatMap((p,i)=>p.rows.map(text=>({page:i+1,text})));
function Reports(){
  const [index,setIndex]=useState(0);
  const item=ragExamples[index];
  return <><Switches label="Company question" items={ragExamples.map(x=>x.chip)} value={index} choose={setIndex}/>
    <div className="customer-question"><small>You</small><strong>{item.question}</strong></div>
    <div className="ex-route" key={index}><div className="ex-paper guide-scan"><small>Retrieved · {item.source}</small><blockquote>{item.context}</blockquote></div><ModelPath label="Context"/>
    <article className="claim-card model-result"><small>Example reply</small><blockquote>{item.rag.map(x=>x.t).join('')}</blockquote><small>Source · {item.source}</small></article></div></>;
}
function Guide({view}:{view:"ask"|"attach"|"retrieve"|"answer"|"try"}){
  const [attached,setAttached]=useState(false),[question,setQuestion]=useState(0);
  const q=questions[question];
  const passage=passages.find(p=>q.terms.every(term=>p.text.toLowerCase().includes(term)));
  const answer=passage?q.answer:'The guide does not specify a delivery fee. Ask the delivery team for a quote.';
  return <>{view==='try'&&<Switches label="Company question" items={questions.map(q=>q.label)} value={question} choose={setQuestion}/>}
    <div className="customer-question"><small>Customer</small><strong>{q.question}</strong></div>
    {view==='ask'?<div className="ex-grid"><div className="prop-scene"><img src="/foundations/mini-handbook.webp" alt="Closed company handbook"/></div>
      <div className="claim-card"><img src="/logos/openai.svg" alt=""/><small>LLM alone · example reply</small><blockquote>I don’t know Cedar Works’ order process. Could you share their guide?</blockquote></div></div>:
    view==='attach'?<div className="attach-room"><img src="/foundations/mini-handbook.webp" alt=""/><div className="ex-paper"><small>Example chat</small>
      {attached?<a className="pdf-file" href={guidePath} target="_blank" rel="noreferrer"><b>PDF</b> {guide.title} ↗</a>:<p>Add the document that describes the company’s process.</p>}
      <button onClick={()=>setAttached(a=>!a)}>{attached?'Remove attachment':'＋ Attach order guide'}</button></div></div>:
    view==='retrieve'?<div className="ex-grid"><div className="ex-paper guide-scan"><small>{guide.title}</small>{guide.pages.map((page,i)=>
      <section key={page.title}><b>p. {i+1} · {page.title}</b>{page.rows.map((line,j)=><span key={line} style={{animationDelay:(i*3+j)*.18+'s'}} className={passage?.text===line?'matched':''}>{line}</span>)}</section>)}</div>
        <div className="passage-copy"><small>Retrieved passage · p. {passage?.page}</small><blockquote>{passage?.text}</blockquote></div></div>:
    <div className="ex-route" key={question}><div className="ex-paper"><small>{passage?'Source passage · p. '+passage.page:'Search result'}</small><blockquote>{passage?.text??'No passage gives a price.'}</blockquote>
      <a className="source-link" href={guidePath+(passage?'#page='+passage.page:'')} target="_blank" rel="noreferrer">Open the company PDF ↗</a></div>
      <ModelPath label="Context"/><div className="claim-card model-result" aria-live="polite"><small>Example assistant reply</small><blockquote>{answer}</blockquote></div></div>}</>;
}
export default function RetrievalFilm(){
  return <LessonFilm id="rag" title="RAG" description="Watch a company PDF become evidence for an answer." steps={steps}>{step=>{
    switch(step){
      case 0: return <Guide view="ask"/>;
      case 1: return <Guide view="attach"/>;
      case 2: return <ChunkGuide/>;
      case 3: return <Guide view="retrieve"/>;
      case 4: return <Guide view="answer"/>;
      case 5: return <SearchByMeaning/>;
      case 6: return <Guide view="try"/>;
      case 7: return <Reports/>;
      default: return <CheckEvidence/>;
    }
  }}</LessonFilm>;
}
