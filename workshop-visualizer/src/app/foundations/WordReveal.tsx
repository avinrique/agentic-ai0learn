import type { CSSProperties } from 'react';
import { makerGroups, type Frame } from './scenes';

export default function WordReveal({step,frame,reveal}:{step:number;frame:Frame;reveal:number}){
  if (step === 4) return (
    <article className="beat makers">
      <small>Model builders · {reveal + 1} of {makerGroups.length}</small>
      <h1>{frame.title}</h1>
      <div className="maker-line" key={reveal}>
        {makerGroups[reveal].map(([icon, maker, model], i) => (
          <figure key={maker} style={{ '--i': i } as CSSProperties}>
            <img src={'/logos/' + icon + '.svg'} alt="" />
            <figcaption>{maker}<strong>{model}</strong></figcaption>
          </figure>
        ))}
      </div>
    </article>
  );
  return <article className={'beat acronym word-'+step}>
    <div className="word-intro"><small>L · L · M</small><h1>{frame.title}<em>.</em></h1><p>{frame.caption}</p></div>
    {step === 1 && <section className="model-size">
      <div className="size-name">Llama 3 <b>8B</b></div>
      <div className="size-reveal" key={reveal}>
        <strong>{reveal === 0 ? '8 billion' : '250 years'}</strong>
        <p>{reveal === 0
          ? 'That’s about how many numbers this model learns during training.'
          : 'About how long it would take to count those numbers, one every second.'}</p>
      </div>
    </section>}
    {step===2 && <div className="bank-examples"><div>I sat on the river <b>bank</b>.<small>Edge of a river</small></div><div>I deposited cash at the <b>bank</b>.<small>A financial institution</small></div></div>}
    {step===3 && <div className="model-example"><small>Example pattern</small><div>One cat → two <b>cats</b></div><div>One dog → two <b>dogs</b></div><hr/><div>One fox → two <em>foxes</em></div></div>}
  </article>;
}
