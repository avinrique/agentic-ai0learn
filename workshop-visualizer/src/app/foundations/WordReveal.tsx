import type { CSSProperties } from 'react';
import type { Frame } from './scenes';

const makers = [
  [['openai','OpenAI','GPT'],['anthropic','Anthropic','Claude'],['google','Google','Gemini']],
  [['meta','Meta','Llama'],['mistral','Mistral AI','Mistral Large']]
];
export default function WordReveal({step,frame,reveal}:{step:number;frame:Frame;reveal:number}){
  if(step===4) return <article className="beat makers"><small>Large language models</small><h1>{frame.title}</h1>
    <div className="maker-line" key={reveal}>{makers[reveal].map(([icon,maker,model],i)=>
      <figure key={maker} style={{'--i':i} as CSSProperties}><img src={'/logos/'+icon+'.svg'} alt=""/><figcaption>{maker}<strong>{model}</strong></figcaption></figure>)}</div><p>{reveal===0 ? frame.caption : "Llama and Mistral Large are two more model families."}</p></article>;
  return <article className={'beat acronym word-'+step}>
    <div className="word-intro"><small>L · L · M</small><h1>{frame.title}<em>.</em></h1><p>{frame.caption}</p></div>
    {step===1 && <section className={'dial-example'+(reveal?' dial-learned':'')} aria-label="Simplified training example">
      <small>{reveal?'After training on puppy stories':'Before learning this pattern'}</small>
      <div className="dial-bank" aria-hidden="true">{[0,1,2,3,4].map(i=><i key={i} style={{'--turn':(i*17-48)+'deg','--change':(i%2?50:-60)+'deg'} as CSSProperties}/>)}</div>
      <div className="dial-sentence">The puppy began to <b key={reveal}>{reveal?'bark.':'____'}</b></div>
      <p>{reveal?'Examples such as “the puppy barked” make “bark” a more likely guess here.':'What would you put in the blank?'}</p>
    </section>}
    {step===2 && <div className="bank-examples"><div>I sat on the river <b>bank</b>.<small>Edge of a river</small></div><div>I deposited cash at the <b>bank</b>.<small>A financial institution</small></div></div>}
    {step===3 && <div className="model-example"><small>Example pattern</small><div>One cat → two <b>cats</b></div><div>One dog → two <b>dogs</b></div><hr/><div>One fox → two <em>foxes</em></div></div>}
  </article>;
}
