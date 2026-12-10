'use client';
import { useState } from 'react';
import LessonFilm, { scene, Switches } from './LessonFilm';
import { citationSets } from './citations';

const steps=[
  scene('Would you cite this paper?', 'A title, two authors, a journal, and a year make a convincing reference. The model can generate all four from familiar patterns.'),
  scene('Open the issue it claims to cite.', 'The reference points to a particular journal issue. Compare the claimed title with that issue’s complete contents in this fictional workshop example.'),
  scene('Which claim does the source support?', 'Use the supplied issue to check each claim. A title missing from a complete contents list and a citation count the issue never reports are different findings.'),
  scene('What should the answer say now?', 'When the cited source fails the check, retract the reference. A trustworthy correction says what was checked and what remains unknown.'),
];
const paper=citationSets[0].items[0];
const contents=['Listening in Noisy Rooms','Learning Word Boundaries'];
const claims=[
  {label:'Claimed paper',text:'This issue contains “'+paper.title+'”.',answer:2,why:'The complete contents list has two articles. Neither has that title.'},
  {label:'Listed paper',text:'This issue contains “Listening in Noisy Rooms”.',answer:0,why:'That title appears in the contents.'},
  {label:'Citation count',text:'“Listening in Noisy Rooms” has 80 citations.',answer:1,why:'The issue lists titles. It gives no citation counts.'},
];
function Verify({step}:{step:number}){
  const [claim,setClaim]=useState(0),[guess,setGuess]=useState<number|null>(null),[corrected,setCorrected]=useState(false);
  const item=claims[claim];
  return <>{step===2&&<Switches label="Claim to check" items={claims.map(c=>c.label)} value={claim} choose={i=>{setClaim(i);setGuess(null);}}/>}
    <div className="ex-grid"><div className="claim-card" key={claim+'-'+corrected}><img src="/logos/openai.svg" alt=""/><small>{step===2?'Claim':'Example assistant reply'}</small>
      <blockquote>{step===2?item.text:corrected?'I withdraw that citation. The named issue contains two articles, and neither has the title I gave. I need a verified source for the original claim.':paper.author+' ('+paper.year+'). '+paper.title+'. '+paper.journal+'.'}</blockquote></div>
      {step===0?<div className="prop-scene"><img src="/foundations/sampling-open-book.webp" alt="Open journal"/><small>Fictional research citation</small></div>:
      <div className="ex-paper guide-scan"><small>Workshop journal · complete issue contents</small><p>{paper.journal} ({paper.year})</p>
        {contents.map((t,i)=><section key={t}><b>Article {i+1}</b><span className={step===2&&guess!==null&&claim===1&&i===0?'matched':''}>{t}</span></section>)}</div>}</div>
    {step===2&&<div className="source-check"><Switches label="Your verdict" items={['Supported','Missing evidence','Contradicted']} value={guess??-1} choose={setGuess}/>
      {guess!==null&&<p role="status">{guess===item.answer?'Correct. ':'Look again. '}{item.why}</p>}</div>}
    {step===3&&<div className="film-buttons"><button aria-pressed={corrected} onClick={()=>setCorrected(!corrected)}>{corrected?'Show original citation':'Correct the answer →'}</button></div>}</>;
}
export default function HallucinationFilm(){return <LessonFilm id="hallucination" title="Hallucination" description="Check a convincing research citation against the issue it names." steps={steps}>{step=><Verify step={step}/>}</LessonFilm>;}
