import { useState } from 'react';
import type { CSSProperties } from 'react';
import type { Frame, Topic } from './scenes';

function Temperature({step}:{step:number}) {
  const [value,setValue]=useState(step===1?.45:1.6);
  const scores=[1,.37,.21].map(weight=>Math.pow(weight,1/value));
  const total=scores.reduce((a,b)=>a+b,0);
  const pct=scores.map(v=>Math.round(v/total*100));
  pct[2]=100-pct[0]-pct[1];
  return <div className="temperature-desk">
    <div className="temp-columns">{['station','valley','mist'].map((word,i)=><div key={word}>
      <b>{pct[i]}%</b><div className="column-track"><i style={{height:pct[i]+'%'}}/></div><strong>{word}</strong></div>)}</div>
    <label>Temperature <output>{value.toFixed(2)}</output><input aria-label="Temperature" type="range" min=".25" max="2" step=".05" value={value} onChange={e=>setValue(Number(e.target.value))}/></label>
    <small>Illustrative probabilities</small>
  </div>;
}

const paperLabels:Record<string,string[][]>={
  'context-memory':[['Latest message'],['Earlier turn','Latest message'],['Summary','Recent turns','New question']],
  'system-prompts':[['System'],['User'],['Ticket time','Assistant']],
  'prompt-writing':[['First attempt'],['Source','Request'],['Response']],
  'hallucination':[['Claim'],['Timetable','Platform field'],['Confirmed','Still unknown']],
  'rag':[['Passenger'],['Handbook · §4'],['Answer','Citation']]
};
export default function WorkshopScene({topic,step,frame}:{topic:Topic;step:number;frame:Frame}){
  const temp=topic.id==='temperature';
  return <article className={'beat workshop-scene scene-'+topic.id}>
    <div className="scene-lead"><small>{topic.name}</small><h1>{frame.title}</h1><p>{frame.caption}</p></div>
    {temp && step>0 ? <Temperature step={step}/> :
    <div className="scene-paper" aria-label={frame.label}>
      {frame.items.map((item,i)=><div className="paper-line" key={item} style={{'--i':i} as CSSProperties}>
        {paperLabels[topic.id] && <small>{paperLabels[topic.id][step][i]}</small>}
        <strong>{item}</strong></div>)}
    </div>}
  </article>;
}
