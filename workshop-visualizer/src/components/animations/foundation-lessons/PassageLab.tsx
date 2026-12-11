'use client';

import { useState } from 'react';
import guide from '@/app/foundations/company-guide.json';
import { Switches } from './LessonFilm';

export function ChunkGuide() {
  const [page, setPage] = useState(0);
  const [split, setSplit] = useState(false);
  const section = guide.pages[page];
  return <>
    <Switches label="Guide page" items={guide.pages.map(p => p.title)} value={page} choose={setPage}/>
    <div className="ex-grid chunk-lab">
      <article className="ex-paper"><small>Page {page+1} · {section.title}</small><blockquote>{section.rows.join(' ')}</blockquote>
        <button onClick={()=>setSplit(value=>!value)}>{split?'Put the page back together':'Split this page'}</button></article>
      <div className="chunk-tray" aria-live="polite" key={section.title}>
        {split ? section.rows.map((text,i)=><article className="passage-copy" key={text} style={{animationDelay:i*.18+'s'}}>
          <small>Passage {i+1} · page {page+1}</small><p>{text}</p></article>) : <p>Which part would help answer a customer’s question?</p>}
      </div>
    </div></>;
}

export function SearchByMeaning() {
  const [mode,setMode] = useState(0);
  const [query,setQuery] = useState(0);
  const phrase = ['approve','give the go-ahead'][query];
  const matching = mode === 1 || guide.pages[0].rows[1].toLowerCase().includes(phrase);
  return <>
    <div className="customer-question"><small>Customer</small><strong>What happens after I {phrase}?</strong></div>
    <Switches label="Customer wording" items={['approve','give the go-ahead']} value={query} choose={setQuery}/>
    <Switches label="Search method" items={['Exact phrase','Meaning match']} value={mode} choose={setMode}/>
    <div className="ex-grid" key={phrase+mode}><article className="ex-paper"><small>Order guide · page 1</small><blockquote>{guide.pages[0].rows[1]}</blockquote></article>
      <article className="claim-card model-result" aria-live="polite"><small>{mode===0?'Exact phrase search':'Illustrated semantic search'}</small>
        <blockquote>{matching?'Passage found':'No exact match'}</blockquote>
        <p>{mode===1?'Both phrases describe approving the drawing. An embedding-based retriever ranks passages by similarity in meaning.':matching?'The guide contains the word “approve”.':'The guide uses “approve”. Try matching the meaning of “give the go-ahead”.'}</p></article></div>
  </>;
}

export function CheckEvidence() {
  const [trial,setTrial] = useState(0);
  const [verdict,setVerdict] = useState<number|null>(null);
  const cases = [
    {source:guide.pages[1].rows[1], answer:'The team will email you to arrange a date.', correct:0, feedback:'The passage answers the question and supports the reply.'},
    {source:guide.pages[1].rows[0], answer:'This passage does not say how I will hear from the team.', correct:1, feedback:'The reply accurately reports what is missing. The retriever selected the packing passage.'},
    {source:guide.pages[1].rows[1], answer:'They will call you tomorrow morning.', correct:2, feedback:'Retrieval found the right passage. The reply changed email to a call and invented a time.'},
  ];
  const item=cases[trial];
  return <><div className="customer-question"><small>Customer</small><strong>How will I find out my delivery date?</strong></div>
    <Switches label="Example run" items={['Run 1','Run 2','Run 3']} value={trial} choose={i=>{setTrial(i);setVerdict(null);}}/>
    <div className="ex-grid" key={trial}><article className="ex-paper"><small>Retrieved passage · page 2</small><blockquote>{item.source}</blockquote></article>
      <article className="claim-card model-result"><small>Example reply</small><blockquote>{item.answer}</blockquote></article></div>
    <Switches label="Evaluate this run" items={['Both look good','Wrong passage','Unsupported reply']} value={verdict??-1} choose={setVerdict}/>
    {verdict!==null && <p className="film-caption" role="status">{verdict===item.correct?'Correct. ':'Check the passage again. '}{item.feedback}</p>}
    <a className="source-link" href="https://www.deeplearning.ai/courses/retrieval-augmented-generation" target="_blank" rel="noreferrer">Further reading · DeepLearning.AI’s RAG course ↗</a></>;
}
