'use client';
import { useState, type CSSProperties } from 'react';
import { useConceptStore } from '@/stores/conceptStore';
import { temperatureSteps } from '@/data/concept-steps';
import TemperatureOpening from './TemperatureOpening';
import TemperaturePlayground from './playgrounds/TemperaturePlayground';
import { TEMP_EXAMPLES, applyTemperature, pct } from './playgrounds/temperatureData';
import { Switches } from './foundation-lessons/LessonFilm';
import './temperature-film.css';

const settings = [0, 0.7, 1.5];
const titles = [
  '', '', '', 'How does the dial change the odds?', 'What happens at zero?',
  'What changes at 0.7?', 'Who gets a chance at 1.5?', 'One prompt, three possible replies.',
  'Which tokens survive the cutoff?', 'What is missing from this request?', 'Can you spot the sampling pattern?',
  'Where does the setting go?', 'Which setting would you try first?', 'Run your own sampling experiment.',
  'Follow one token from score to sentence.',
];

function SamplingLens({step, example, setExample}: {step: number; example: number; setExample: (i: number) => void}) {
  const [temperature, setTemperature] = useState(1);
  const [draws, setDraws] = useState<string[]>([]);
  const data = TEMP_EXAMPLES[example];
  const t = step === 3 ? temperature : settings[step - 4];
  const odds = applyTemperature(data.tokens, t);
  let edge = 0;
  const slices = odds.map((share,i)=>{
    const start = edge;
    edge += share * 360;
    return {start,end:edge,color:data.tokens[i].color};
  });
  const lastPick = data.tokens.findIndex(token=>token.label===draws[draws.length-1]);
  const [spin,setSpin] = useState(0);
  function draw() {
    const results = Array.from({length: 6}, () => {
      let remaining = Math.random();
      const pick = data.tokens.find((_, i) => (remaining -= odds[i]) < 0);
      return (pick ?? data.tokens[data.tokens.length - 1]).label;
    });
    setDraws(results);
    setSpin(n=>n+1);
  }
  return <>
    <Switches label="Prompt" items={TEMP_EXAMPLES.slice(0,3).map(x => x.chip)} value={example}
      choose={i => {setExample(i); setDraws([]);}}/>
    <div className="temp-spread"><div className="temp-postcard">
      <img className={example === 0 ? 'full-photo' : ''} alt="" src={['/temperature/paris.webp','/foundations/sampling-blue-book.webp','/foundations/sampling-dragon.webp'][example]}/>
      {step!==3&&<div className="temp-wheel-station" aria-hidden="true"><div className="temp-wheel" style={{
        background:'conic-gradient('+slices.map(s=>s.color+' '+s.start+'deg '+s.end+'deg').join(',')+')',
      }}><i key={spin} style={{'--finish':(lastPick<0?0:(slices[lastPick].start+slices[lastPick].end)/2)+'deg'} as CSSProperties}/></div>
        <span>{lastPick<0?'Next-token wheel':'Last draw · '+draws[draws.length-1]}</span></div>}
      <div className="temp-photo-caption"><small>Complete the sentence</small><h3>{data.prompt} ____</h3></div>
    </div><div className="temp-console">
      {step === 3 ? <><small>Softmax · scores to probabilities</small><p className="temp-equation">P(i) = exp(zᵢ / T) / Σⱼ exp(zⱼ / T)</p>
        <Switches label="Scale the scores" items={['T = 0.5','T = 1','T = 2']} value={[0.5,1,2].indexOf(t)} choose={i=>setTemperature([0.5,1,2][i])}/></> :
        <small>{step === 4 ? 'Greedy decoding' : 'Weighted sampling'} · T = {t}</small>}
      <div className="temp-bars">{data.tokens.map((v,i)=><div key={v.label}><b>{v.label}</b><span><i style={{width:odds[i]*100+'%',background:v.color}}/></span><output>{pct(odds[i])}</output></div>)}</div>
      {step !== 3 && <><button onClick={draw}>Draw six times</button><div className="temp-slips" aria-live="polite">{draws.map((word,i)=><span key={word+i} style={{animationDelay:i*.09+'s'}}>{word}</span>)}</div></>}
    </div></div></>;
}

const comparisons = [
  {label:'Python', prompt:'How do I sort a list in Python?', replies:['Use sorted(items).','Use sorted(items) to make a new list. Use items.sort() to update the original.','Imagine sorting a bookshelf. sorted(items) hands you a second shelf in order.']},
  {label:'Coffee shop', prompt:'Suggest a name for my coffee shop.', replies:['The Daily Grind','Morning Ritual','Velvet Thunder Beans']},
  {label:'Ocean', prompt:'Describe the ocean in one sentence.', replies:['The ocean is a vast body of salt water.','The ocean rolls in and out like a restless blue giant.','Under a silver moon, the ocean turns the pages of its liquid library.']},
];
function Replies() {
  const [idx,setIdx] = useState(1);
  const item = comparisons[idx];
  return <><Switches label="Compare prompts" items={comparisons.map(x=>x.label)} value={idx} choose={setIdx}/>
    <h3 className="temp-prompt">{item.prompt}</h3><div className="temp-triptych" key={idx}>{item.replies.map((reply,i)=>
      <article className="temp-print" key={reply} style={{animationDelay:i*.2+'s'}}><small>T = {settings[i]}</small><p>{reply}</p></article>)}</div></>;
}

const tasks = [
  {name:'Extract a date', prompt:'Return the invoice date as YYYY-MM-DD.', value:0, why:'Start low for repeatable formatting. Validate the extracted date against the invoice.'},
  {name:'Draft an email', prompt:'Thank Maya for sending the drawing.', value:0.7, why:'A middle setting gives you several natural phrasings for the same message.'},
  {name:'Name a café', prompt:'Give me unusual names for my coffee shop.', value:1.5, why:'Try a higher setting to explore more names. Keep the ones that fit the shop.'},
];
function TaskPicker() {
  const [idx,setIdx] = useState(0);
  const task = tasks[idx];
  return <><Switches label="Choose a task" items={tasks.map(x=>x.name)} value={idx} choose={setIdx}/><div className="temp-spread" key={idx}>
    <article className="temp-print"><small>Your request</small><p>{task.prompt}</p></article><div className="temp-console"><small>One starting point</small>
    <div className="dial-gauge" aria-hidden="true"><i style={{transform:'rotate('+(-65+task.value*62)+'deg)'}}/></div><h3>T = {task.value}</h3><p>{task.why}</p></div></div></>;
}
function PromptRepair() {
  const [clear,setClear] = useState(0);
  return <><Switches label="Prompt detail" items={['Vague prompt','Add the job and input']} value={clear} choose={setClear}/><div className="temp-spread" key={clear}>
    <article className="temp-print"><small>You · T = 0</small><p>{clear?'Sort [4, 1, 3] in ascending order. Return only the list.':'Fix my list.'}</p></article>
    <article className="temp-console"><small>Example reply</small><h3>{clear?'[1, 3, 4]':'What list would you like me to fix?'}</h3></article></div></>;
}
function Guess(){
  const [guess,setGuess] = useState<number|null>(null);
  const runs = [['little','little','little','little','little','little'],['young','little','girl','little','king','dragon']];
  return <><h3 className="temp-prompt">“Once upon a time there was a ____”</h3><div className="temp-spread">{runs.map((run,i)=>
    <article key={i} className="temp-console"><small>Recorded example · Run {i+1}</small><div className="temp-slips">{run.map((word,j)=><span style={{animationDelay:j*.16+'s'}} key={j}>{word}</span>)}</div>
    <button aria-pressed={guess===i} onClick={()=>setGuess(i)}>Run {i+1} used greedy decoding</button></article>)}</div>
    {guess!==null && <p role="status" className="temp-outcome">{guess===0?'Correct. Run 1 used T = 0.':'Look at Run 2 again. Greedy decoding always takes the top token for this fixed prompt.'} Run 2 used T = 1.5. Repetition alone cannot identify a temperature.</p>}</>;
}
function Request(){
  const [idx,setIdx] = useState(0);
  return <><Switches label="Request temperature" items={settings.map(t=>'T = '+t)} value={idx} choose={setIdx}/>
    <div className="temp-spread"><article className="temp-print"><small>Illustrative request body</small><pre>{JSON.stringify({prompt:'The best pizza topping is',temperature:settings[idx]},null,2)}</pre></article>
    <div className="temp-console" key={idx}><small>Sampler receives the setting</small><h3>T = {settings[idx]}</h3><p>{['Select the top token each time.','Give the leading token more of the probability mass.','Spread probability across more possible toppings.'][idx]}</p></div></div></>;
}
function Recap(){
  const [phase,setPhase] = useState(0);
  const [word,setWord] = useState('');
  const odds = applyTemperature(TEMP_EXAMPLES[2].tokens,1.5);
  function advance(){
    if(phase===1){
      let r=Math.random();
      const token=TEMP_EXAMPLES[2].tokens.find((_,i)=>(r-=odds[i])<0);
      setWord(token?.label??'dragon');
    }
    setPhase((phase+1)%3);
  }
  return <div className="temp-console"><small>Once upon a time there was a …</small>
    <div className="temp-sequence">{['Score tokens','Apply T = 1.5','Draw one token'].map((label,i)=><b data-active={phase===i} key={label}>{label}</b>)}</div>
    <div className="temp-recap-odds" key={phase} aria-hidden="true">{TEMP_EXAMPLES[2].tokens.map((token,i)=><span style={{flexGrow:phase===0?token.base:odds[i]*100,background:token.color,opacity:phase===2&&token.label!==word ? 0.3 : 1}} key={token.label}>{token.label}</span>)}</div>
    <h3 key={phase}>{phase===0?'At T = 1, “little” leads with 34%.':phase===1?'After scaling, “little” has '+pct(odds[0])+' and “dragon” has '+pct(odds[4])+'.':'Once upon a time there was a '+word+' …'}</h3>
    <button onClick={advance}>{['Reshape the odds →','Draw a token →','Replay the sequence'][phase]}</button></div>;
}
export default function TemperatureAnim(){
  const current = useConceptStore(s=>s.currentStep);
  const [example,setExample]=useState(2);
  const step = Math.min(current, temperatureSteps.length-1);
  if(step<3)return <TemperatureOpening key={step} step={step}/>;
  return <section className="lesson-film temperature-film"><div className="film-inner" key={step}><header className="film-heading"><small>Temperature</small><h2>{titles[step]}</h2></header>
    {step<=6 ? <SamplingLens step={step} example={example} setExample={setExample}/> : step===7 ? <Replies/> : step===8 || step===13 ? <TemperaturePlayground shortlistOnly={step===8}/> :
      step===9 ? <PromptRepair/> : step===10 ? <Guess/> : step===11 ? <Request/> : step===12 ? <TaskPicker/> : <Recap/>}
    <footer className="film-footer"><p>{temperatureSteps[step].explanation}</p></footer></div></section>;
}
