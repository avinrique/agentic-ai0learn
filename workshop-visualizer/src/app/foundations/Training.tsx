import { useState } from 'react';
import SourceIllustration from './SourceIllustration';

const tokens=['She','poured','a','cup','of'];
const vectors=['0.2, −0.4','0.8, 0.1','−0.3, 0.5','0.6, 0.2','−0.1, 0.7'];
const sources = [
  ['book','Book','She poured a cup of tea.'],
  ['code','Code','print("Hello")'],
  ['web','Web page','Rain is expected today.']
] as const;
export default function Training({step,reveal}:{step:number;reveal:number}){
  const [selected,select] = useState(3);
  if(step===0) return <article className="beat factory source-reveal">
    <h1>Where does training text come from?</h1>
    {reveal>0 && <div className="source-gallery">{sources.slice(0,reveal).map(([asset,name,sample])=>
      <figure key={name}><SourceIllustration source={asset}/><figcaption><strong>{name}</strong><q>{sample}</q></figcaption></figure>
    )}</div>}
    {reveal===4 && <p className="source-bridge">Teams select and clean these examples. Follow the line from the book into the model.</p>}
  </article>;
  return <article className="beat factory embedding-focus">
    <small>Inside the language model</small>
    <h1>How does it read a token?</h1>
    <div className="token-selector" role="group" aria-label="Choose a token">
      {tokens.map((word,i)=><button key={word} aria-pressed={selected===i} onClick={()=>select(i)}>{word}</button>)}
    </div>
    <div className="embedding-lookup" key={selected} aria-live="polite">
      <section><small>Token</small><strong>{tokens[selected]}</strong></section>
      <i aria-hidden="true">→</i>
      <section><small>Look up ID</small><strong>{[11,27,4,38,6][selected]}</strong></section>
      <i aria-hidden="true">→</i>
      <section className="embedding-pair"><small>Numbers the model uses</small><strong>[{vectors[selected]}]</strong></section>
    </div>
    <p>Each token has a number, like an entry in an index. The model looks it up to find a list of numbers called an <b>embedding</b>. These values are examples.</p>
  </article>;
}
