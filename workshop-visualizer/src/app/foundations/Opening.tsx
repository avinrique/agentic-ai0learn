import Weights from './Weights';
import type { CSSProperties } from 'react';
import type { Frame } from './scenes';
const beat=(i:number)=>({'--i':i} as CSSProperties);
const marks=[['openai','ChatGPT'],['claude','Claude'],['gemini','Gemini']];
const sources=[['dictionary','Books'],['laptop','Code'],['web','Web pages']];
const tools=[['editor','Run code'],['browser','Browse'],['api','Call APIs']];

function ArtworkRow({entries}:{entries:string[][]}){
  return <div className="art-row">{entries.map(([art,name],i)=><figure key={art} style={beat(i)}>
    <img src={'/foundations/'+art+'.webp'} alt=""/><figcaption>{name}</figcaption></figure>)}</div>;
}
export default function Opening({step,agent,frame,paused}:{paused:boolean;step:number;agent:boolean;frame:Frame}) {
  if(agent && step>0) return <article className="beat receipt">
    <div className="receipt-copy"><small>{frame.label}</small><h1>{frame.title}</h1><p>{frame.caption}</p></div>
    <div className="ticket"><div className="ticket-head">RIVER EXPRESS <span>↗</span></div>
    <div className="ticket-path"><span>Model</span><i/><span>Timetable API</span></div>
    {step===1?<code>lookup_departure<br/>(&quot;River Express&quot;)</code>:<><span className="ticket-clock">14:20</span><strong>Scheduled departure</strong></>}
    <div className="barcode"/></div></article>;
  if(agent) return <article className="beat act"><small>Agents &amp; tools</small><h1>What if it could <em>act?</em></h1><ArtworkRow entries={tools}/><p>{frame.caption}</p></article>;
  switch(step){
    case 0:return <article className="beat poster"><div className="portrait"/><div className="poster-copy"><small>Agentic AI workshop</small>
      <h1 aria-label="What is an LLM?"><span>What is an</span><strong>LLM<span>?</span></strong></h1></div></article>;
    case 1:return <article className="beat meaning"><small>LLM, expanded</small><h1>{['Large','language','model'].map((w,i)=><span style={beat(i)} key={w}><b>{w[0].toUpperCase()}</b>{w.slice(1)}</span>)}</h1><p>{frame.caption}</p>
      <div className="mark-row">{marks.map(([asset,name],i)=><div key={asset} style={beat(i)}><img alt="" src={'/logos/presenter/'+asset+'.svg'}/>{name}</div>)}</div></article>;
    case 2:return <article className="beat learning"><small>Training</small><h1>How does it <em>learn?</em></h1><div className="learning-flow"><ArtworkRow entries={sources}/><div className="flow-wire"><i/><i/><i/></div><div className="weight-field"><Weights paused={paused}/><b>Learned patterns</b></div></div><p>{frame.caption}</p></article>;
    case 3:case 4:return <article className={'beat storybook '+(step===4?'answered':'')}><small>{step===3?'Finish the sentence':'Next-token prediction'}</small>
      <h1 aria-label={frame.title}><span>Once upon a</span>{' '}<em>{step===4?'time':<span className="blank">…</span>}</em></h1>
      {step===4&&<div className="next-words"><span>Once</span><span>upon</span><span>a</span><span>time</span><b>→</b><span>there</span><span>was</span></div>}
      <p>{frame.caption}</p></article>;
    default:return <article className="beat departure"><small>Prediction meets the real world</small><h1>Can it check a <em>timetable?</em></h1>
      <div className="departure-board"><span>RIVER EXPRESS</span><b aria-label="Time unknown">{['–','–',':','–','–'].map((c,i)=><i style={beat(i)} key={i}>{c}</i>)}</b></div><p>{frame.caption}</p></article>;
  }
}
