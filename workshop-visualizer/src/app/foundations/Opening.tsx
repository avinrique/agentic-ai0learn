import { Picks, stories, timetable } from './Examples';
import WordReveal from './WordReveal';
import LearningSequence from './LearningSequence';
import Training from './Training';
import type { CSSProperties } from 'react';
import type { Frame } from './scenes';
const beat=(i:number)=>({'--i':i} as CSSProperties);
const tools=[['editor','Run code'],['browser','Browse'],['api','Call APIs']];

function ArtworkRow({entries}:{entries:string[][]}){
  return <div className="art-row">{entries.map(([art,name],i)=><figure key={art} style={beat(i)}>
    <img src={'/foundations/'+art+'.webp'} alt=""/><figcaption>{name}</figcaption></figure>)}</div>;
}
type Props = {reveal:number;paused:boolean;step:number;agent:boolean;frame:Frame;story:number;train:number;chooseStory:(n:number)=>void;chooseTrain:(n:number)=>void};
export default function Opening({step,agent,frame,reveal,story,train,chooseStory,chooseTrain}:Props) {
  const sentence=stories[story];
  const service=timetable[train];
  if(agent && step>0) return <article className="beat receipt">
    <div className="receipt-copy"><small>{frame.label}</small><h1>{frame.title}</h1><p>{frame.caption}</p></div>
    <div className="lookup-example">{step===1 && <Picks label="Train to look up" options={timetable.map(row=>row.name)} choice={train} onPick={chooseTrain}/>}
    <div className="ticket" key={train}><div className="ticket-head">{service.name.toUpperCase()} <span>↗</span></div>
    <div className={'ticket-path '+(step===1?'outbound':'inbound')}><span>Model</span><i/><span>App</span><i/><span>Timetable</span></div>
    {step===1?<code>lookup_departure<br/>(&quot;{service.name}&quot;)</code>:<><span className="ticket-clock">{service.time}</span><strong>Updated departure</strong><p className="lookup-reply">“The {service.name} leaves at {service.time}.”</p></>}
    <div className="barcode"/></div></div></article>;
  if(agent) return <article className="beat act"><small>Agents &amp; tools</small><h1>What if it could <em>act?</em></h1><ArtworkRow entries={tools}/><p>{frame.caption}</p></article>;
  switch(step){
    case 0:return <article className="beat poster"><div className="portrait"/><div className="poster-copy"><small>Agentic AI workshop</small>
      <h1 aria-label="What is an LLM?"><span>What is an</span><strong>LLM<span>?</span></strong></h1></div></article>;
    case 1:case 2:case 3:case 4:return <WordReveal reveal={reveal} step={step} frame={frame}/>;
    case 5:return <Training reveal={reveal} step={0}/>;
    case 6:return <LearningSequence reveal={0}/>;
    case 7:return <Training reveal={0} step={1}/>;
    case 8:return <LearningSequence reveal={reveal+1}/>;
    case 9:case 10:return <article className={'beat prediction '+(step===10?'answered':'')}><small>Predict the next token</small>
      {step===9 && <Picks label="Sentence example" options={stories.map(s=>s.genre)} choice={story} onPick={chooseStory}/>}
      <div className="context-clue"><small>What the model has read</small><strong>{sentence.clue}</strong></div>
      <h1 key={story}>{sentence.prompt} <em>{step===10?sentence.token:'____'}</em></h1>
      {step===9 ? <p>Which fits the clue better: <b>{sentence.token}</b> or <b>{sentence.other}</b>? Try changing the scene.</p> :
        <><div className="generated-tail"><b>{sentence.token}</b>{sentence.rest.map((word,i)=><span style={{animationDelay:(.8+i*.65)+'s'}} key={word}>{word}</span>)}</div><p>One possible ending. Each new token joins the sentence before the model predicts another.</p></>}
      </article>;
    default:return <article className="beat reality"><small>Simulated station · River Express</small><h1>When does my train actually leave?</h1>
      <div className="two-times"><div><small>Printed on my ticket</small><strong>14:00</strong><span>Original departure</span></div><b>→</b><div><small>Today’s station board</small><strong>14:20</strong><span>Delayed by 20 minutes</span></div></div>
      <p>Reading the ticket gives you 14:00. Checking the updated board gives you 14:20. How could a chat assistant get that update?</p></article>;
  }
}
