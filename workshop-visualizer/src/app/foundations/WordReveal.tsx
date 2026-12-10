import type { CSSProperties } from 'react';
import type { Frame } from './scenes';

export default function WordReveal({step,frame}:{step:number;frame:Frame}){
  if(step===4) return <article className="beat makers"><small>Large language models</small><h1>{frame.title}</h1>
    <div className="maker-line">{[['openai','OpenAI','GPT'],['anthropic','Anthropic','Claude'],['google','Google','Gemini']].map(([icon,maker,model],i)=>
      <figure key={maker} style={{'--i':i} as CSSProperties}><img src={'/logos/'+icon+'.svg'} alt=""/><figcaption>{maker}<strong>{model}</strong></figcaption></figure>)}</div><p>{frame.caption}</p></article>;
  return <article className={'beat acronym word-'+step}>
    <div className="word-intro"><small>L · L · M</small><h1>{frame.title}<em>.</em></h1><p>{frame.caption}</p></div>
    {step===1 && <div className="scale-window" role="img" aria-label="One highlighted weight surrounded by a growing field of weights">
      <div className="weight-cloud"/><div className="one-weight">0.42</div><strong>One learned weight</strong></div>}
    {step===2 && <div className="bank-examples"><div>I sat on the river <b>bank</b>.<small>Edge of a river</small></div><div>I deposited cash at the <b>bank</b>.<small>A financial institution</small></div></div>}
    {step===3 && <div className="model-example"><small>Example pattern</small><div>One cat → two <b>cats</b></div><div>One dog → two <b>dogs</b></div><hr/><div>One fox → two <em>foxes</em></div></div>}
  </article>;
}
