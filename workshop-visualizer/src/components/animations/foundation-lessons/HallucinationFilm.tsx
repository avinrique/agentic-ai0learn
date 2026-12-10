'use client';
import { useState } from 'react';
import LessonFilm, { scene, Switches } from './LessonFilm';

const steps=[
  scene('Would you walk to platform 7?', 'A passenger asks for the platform. The model can generate a plausible station announcement even when it has no platform information.'),
  scene('Check the claim against the board.', 'The board confirms a departure time. It lists the platform as pending. Giving a specific platform here is an invented detail.'),
  scene('Which part can you verify?', 'Compare each claim with the same board. A missing fact and a conflicting fact require different explanations.'),
  scene('Write an answer the board supports.', 'Keep the confirmed time, say which detail is missing, and tell the passenger where to check. Lowering temperature cannot supply a missing platform number.'),
];
const claims=[
  {name:'Platform 7',text:'Your train leaves from platform 7.',verdict:1,field:'Platform',reason:'The platform is pending. The board gives no number.'},
  {name:'14:20 departure',text:'Your train leaves at 14:20.',verdict:0,field:'Departure',reason:'The departure field says 14:20.'},
  {name:'15:20 departure',text:'Your train leaves at 15:20.',verdict:2,field:'Departure',reason:'The board lists 14:20, one hour earlier.'},
];
const verdicts=['Supported','Missing evidence','Contradicted'];
function DepartureBoard({field}:{field:string}){return <div className="departure-board"><small>River Express · station board</small>{[['Departure','14:20'],['Platform','Pending']].map(([key,value])=>
  <div key={key} className={field===key?'read-field':''}><span>{key}</span><strong>{value}</strong></div>)}</div>;}
function Verify({step}:{step:number}){
  const [claim,setClaim]=useState(0),[guess,setGuess]=useState<number|null>(null),[checked,setChecked]=useState(false);
  const item=claims[claim];
  return <>{step===2&&<Switches label="Claim to check" items={claims.map(c=>c.name)} value={claim} choose={n=>{setClaim(n);setGuess(null);}}/>}
    <div className="ex-grid"><div className="claim-card" key={item.name+checked}><img src="/logos/openai.svg" alt=""/><small>Example assistant reply</small>
      <blockquote>{step===3&&checked?'The River Express leaves at 14:20. The platform is pending. Check the station board before boarding.':item.text}</blockquote></div>
      {step===0?<div className="prop-scene rail-platform"><span className="platform-sign" aria-label="Platform unknown">?</span><img src="/foundations/mini-train.webp" alt="Train arriving at the station"/></div>:
        <DepartureBoard field={step===2&&guess===null?'':item.field}/>}</div>
    {step===2&&<div className="source-check"><Switches label="Your verdict" items={verdicts} value={guess??-1} choose={setGuess}/>
      {guess!==null&&<p aria-live="polite">{guess===item.verdict?'Correct. ':'Look again. '}{item.reason}</p>}</div>}
    {step===3&&<div className="film-buttons"><button aria-pressed={checked} onClick={()=>setChecked(v=>!v)}>{checked?'Show original reply':'Answer from the board →'}</button></div>}</>;
}
export default function HallucinationFilm(){return <LessonFilm id="hallucination" title="Hallucination" description="Test a confident answer against a source." steps={steps}>{step=><Verify step={step}/>}</LessonFilm>;}
