import { Picks, stories, timetable } from './Examples';
import WordReveal from './WordReveal';
import Weights from './Weights';
import type { CSSProperties } from 'react';
import type { Frame } from './scenes';
const beat=(i:number)=>({'--i':i} as CSSProperties);
const sources=[['dictionary','Books'],['laptop','Code'],['web','Web pages']];
const tools=[['editor','Run code'],['browser','Browse'],['api','Call APIs']];

function ArtworkRow({entries}:{entries:string[][]}){
  return <div className="art-row">{entries.map(([art,name],i)=><figure key={art} style={beat(i)}>
    <img src={'/foundations/'+art+'.webp'} alt=""/><figcaption>{name}</figcaption></figure>)}</div>;
}
type Props = {paused:boolean;step:number;agent:boolean;frame:Frame;story:number;train:number;chooseStory:(n:number)=>void;chooseTrain:(n:number)=>void};
export default function Opening({step,agent,frame,paused,story,train,chooseStory,chooseTrain}:Props) {
  const sentence=stories[story];
  const service=timetable[train];
  if(agent && step>0) return <article className="beat receipt">
    <div className="receipt-copy"><small>{frame.label}</small><h1>{frame.title}</h1><p>{frame.caption}</p></div>
    <div className="lookup-example">{step===1 && <Picks label="Train to look up" options={timetable.map(row=>row.name)} choice={train} onPick={chooseTrain}/>}
    <div className="ticket" key={train}><div className="ticket-head">{service.name.toUpperCase()} <span>↗</span></div>
    <div className={'ticket-path '+(step===1?'outbound':'inbound')}><span>Model</span><i/><span>Timetable API</span></div>
    {step===1?<code>lookup_departure<br/>(&quot;{service.name}&quot;)</code>:<><span className="ticket-clock">{service.time}</span><strong>Scheduled departure</strong><p className="lookup-reply">“The {service.name} leaves at {service.time}.”</p></>}
    <div className="barcode"/></div></div></article>;
  if(agent) return <article className="beat act"><small>Agents &amp; tools</small><h1>What if it could <em>act?</em></h1><ArtworkRow entries={tools}/><p>{frame.caption}</p></article>;
  switch(step){
    case 0:return <article className="beat poster"><div className="portrait"/><div className="poster-copy"><small>Agentic AI workshop</small>
      <h1 aria-label="What is an LLM?"><span>What is an</span><strong>LLM<span>?</span></strong></h1></div></article>;
    case 1:case 2:case 3:case 4:return <WordReveal step={step} frame={frame}/>;
    case 5:return <article className="beat learning"><small>Training</small><h1>How does it <em>learn?</em></h1><div className="learning-flow"><ArtworkRow entries={sources}/><div className="flow-wire"><i/><i/><i/></div><div className="weight-field"><Weights paused={paused}/><b>Learned patterns</b></div></div>
      <div className="training-line"><small>Example training text</small><strong>She poured a cup of <em>tea.</em></strong></div>
      <p>During training, the model guesses what follows “a cup of”. The text supplies the answer, “tea”. Training adjusts numbers inside the model to make that token more likely in this context.</p></article>;
    case 6:case 7:return <article className={'beat storybook '+(step===7?'answered':'')}><small>{step===6?'Finish the sentence':'Next-token prediction'}</small>
      {step===6&&<Picks label="Sentence example" options={stories.map(s=>s.genre)} choice={story} onPick={chooseStory}/>}
      <h1 key={story}><span>{sentence.prompt}</span>{' '}<em>{step===7?sentence.token:<span className="blank">…</span>}</em></h1>
      {step===7&&<div className="next-words">{sentence.prompt.split(' ').map(w=><span key={w}>{w}</span>)}<span>{sentence.token}</span><b>→</b>{sentence.rest.map(w=><span key={w}>{w}</span>)}</div>}
      <p>{frame.caption}</p></article>;
    default:return <article className="beat departure"><small>Prediction meets the real world</small><h1>Can it check a <em>timetable?</em></h1>
      <div className="departure-board"><span>RIVER EXPRESS</span><b aria-label="Time unknown">{['–','–',':','–','–'].map((c,i)=><i style={beat(i)} key={i}>{c}</i>)}</b></div><p>{frame.caption}</p></article>;
  }
}
