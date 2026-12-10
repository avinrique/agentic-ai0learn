import WorkedExample from './Examples';
import Temperature from './Temperature';
import type { CSSProperties } from 'react';
import type { Frame, Topic } from './scenes';

const paperLabels:Record<string,string[][]>={
  'context-memory':[['Latest message'],['Earlier turn','Latest message'],['Summary','Recent turns','New question']],
  'system-prompts':[['System'],['App instruction','Passenger'],['Ticket time','Assistant']],
  'prompt-writing':[['First attempt'],['Source','Request'],['Response']],
  'hallucination':[['Claim'],['Claim to check','Station record'],['Confirmed','Still unknown']],
  'rag':[['Passenger'],['Passenger question','Other search result','Retrieved passage'],['Answer','Citation']]
};
export default function WorkshopScene({topic,step,frame,example,onExample}:{topic:Topic;step:number;frame:Frame;example:number;onExample:(i:number)=>void}){
  if(topic.id==='temperature') return <Temperature frame={frame} step={step} example={example} onExample={onExample}/>;
  if(topic.id==='context-memory' && step<2) return <article className="beat workshop-scene scene-context-memory">
    <div className="scene-lead"><small>Context &amp; memory</small><h1>{frame.title}</h1><p>{frame.caption}</p></div>
    <div className="scene-paper" aria-label="Conversation at the station">{[
      ['Passenger','I booked the River Express.'],
      ['Station guide','What would you like to know?'],
      ['Passenger','When does it leave?']
    ].map(([speaker,line],i)=><div className="paper-line" key={i} style={{'--i':i} as CSSProperties}><small>{speaker}</small><strong>{step===1 && i===2 ? <>When does <mark>it</mark> leave?</> : line}</strong></div>)}</div>
  </article>;
  return <article className={'beat workshop-scene scene-'+topic.id}>
    <div className="scene-lead"><small>{topic.name}</small><h1>{frame.title}</h1><p>{frame.caption}</p></div>
    {step===2 ? <WorkedExample id={topic.id}/> :
    <div className="scene-paper" aria-label={frame.label}>
      {frame.items.map((item,i)=><div className="paper-line" key={item} style={{'--i':i} as CSSProperties}>
        {paperLabels[topic.id] && <small>{paperLabels[topic.id][step][i]}</small>}
        <strong>{item}</strong></div>)}
    </div>}
  </article>;
}
