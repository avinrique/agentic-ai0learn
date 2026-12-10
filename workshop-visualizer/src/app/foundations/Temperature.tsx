import { useState } from 'react';
import type { Frame } from './scenes';
import { Picks } from './Examples';

const examples=[
  {name:'Breakfast',start:'I spread my toast with',words:['butter','jam','honey'],weights:[.68,.22,.10]},
  {name:'Bedtime',start:'Before bed, I read a',words:['book','comic','poem'],weights:[.78,.15,.07]},
  {name:'Dragon story',start:'The dragon guarded the',words:['treasure','castle','eggs'],weights:[.57,.29,.14]}
];

export default function Temperature({step,example,onExample,frame}:{frame:Frame;step:number;example:number;onExample:(i:number)=>void}){
  const [value,setValue]=useState(step===1?.45:1.65);
  const [draws,setDraws]=useState<string[]>([]);
  const {start,words,weights}=examples[example];
  const scores=weights.map(w=>Math.pow(w,1/value));
  const sum=scores.reduce((a,b)=>a+b,0);
  const percentages=scores.map(w=>Math.floor(100*w/sum));
  const remainder=100-percentages.reduce((a,b)=>a+b,0);
  scores.map((w,i)=>({i,part:100*w/sum-percentages[i]})).sort((a,b)=>b.part-a.part).slice(0,remainder).forEach(({i})=>percentages[i]++);
  function draw(){
    const r=Math.random()*sum;
    const word=words[r<scores[0]?0:r<scores[0]+scores[1]?1:2];
    setDraws(prior=>[...prior,word]);
  }
  return <article className="beat temp-lab">
    <small>Temperature</small>
    <h1>{frame.title}</h1>
    <Picks label="Choose a sentence" options={examples.map(e=>e.name)} choice={example} onPick={i=>{onExample(i);setDraws([]);}}/>
    <div className="temp-sentence" aria-live="polite">{start}{' '}<em key={example+'-'+draws.length}>{draws.length?draws[draws.length-1]+'.':'____'}</em></div>
    {step===0 ? <p>{frame.caption}</p> : <>
      <div className="odds-panel">
        <div className="word-odds">{words.map((word,i)=><div key={word}><strong>{word}</strong><div className="odds-track"><i style={{width:percentages[i]+'%'}}/></div><b>{percentages[i]}%</b></div>)}</div>
        <div className="draw-controls"><label>Temperature <output>{value.toFixed(2)}</output><input type="range" aria-label="Temperature" aria-description="Use the up and down arrows to adjust temperature." min=".25" max="2" step=".05" value={value} onChange={e=>{setValue(Number(e.target.value));setDraws([]);}}/></label>
          <button onClick={draw}>Draw next word</button>
          <small>Illustrative odds for three possible endings</small>
        </div>
      </div>
      {draws.length>0 && <div className="recent-draws"><small>Recent draws</small>{draws.slice(-5).map((w,i)=><span key={draws.length+'-'+i}>{w}</span>)}</div>}
      <p>{value<.8 ? 'The longest bar gets most of the draws. Try drawing three times with the sentence unchanged.' : value>1.2 ? 'The shorter bars now get more chances. A higher setting gives more variety. It does not grade which ending is better.' : 'Each bar shows the chance of drawing that word. Move the slider to see the odds change before you draw.'}</p>
    </>}
  </article>;
}
