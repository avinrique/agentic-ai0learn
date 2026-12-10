import type { CSSProperties } from 'react';
import { featuredMakers, moreMakers, type Frame } from './scenes';

export default function WordReveal({step,frame,reveal}:{step:number;frame:Frame;reveal:number}){
  if (step === 4) return (
    <article className="beat makers maker-camera" data-overview={reveal === 1}>
      <section className="maker-feature" aria-hidden={reveal === 1}>
        <small>Model builders</small>
        <h1>{frame.title}</h1>
        <div className="maker-line">
          {featuredMakers.map(([icon, maker, model], i) => (
            <figure key={maker} style={{ '--i': i } as CSSProperties}>
              <img src={'/logos/' + icon + '.svg'} alt="" />
              <figcaption>{maker}<strong>{model}</strong></figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="maker-overview" aria-hidden={reveal === 0}>
        <h1>{moreMakers.length} more model builders</h1>
        <div className="maker-wall">
          {moreMakers.map(([icon, maker, model]) => (
            <figure key={maker}>
              <img src={'/logos/' + icon + '.svg'} alt="" />
              <figcaption><strong>{maker}</strong><span>{model}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>
    </article>
  );
  return <article className={'beat acronym word-'+step}>
    <div className="word-intro"><small>L · L · M</small><h1>{frame.title}<em>.</em></h1><p>{frame.caption}</p></div>
    {step === 1 && <section className="model-size">
      <img className="size-object" src="/logos/meta.svg" alt="Meta" />
      <div className="parameter-grid" aria-hidden="true">{Array.from({length:32},(_,i)=><i key={i} style={{'--i':i} as CSSProperties}/>)}</div>
      <div className="size-name">Llama 3 <b>8B</b></div>
      <div className="size-reveal" key={reveal}>
        <strong>{reveal === 0 ? '8 billion' : '250 years'}</strong>
        <p>{reveal === 0
          ? 'That’s about how many numbers this model learns during training.'
          : 'About how long it would take to count those numbers, one every second.'}</p>
      </div>
    </section>}
    {step === 2 && <figure className="meaning-postcard" key={reveal}>
      <img src={'/foundations/' + (reveal ? 'bank-building' : 'river-landscape') + '.webp'} alt="" />
      <figcaption>{reveal ? <>I deposited <mark>cash</mark> at the <b>bank</b>.</> : <>I sat on the <mark>river</mark> <b>bank</b>.</>}
        <small>{reveal ? 'A place to keep money' : 'The edge of a river'}</small>
      </figcaption>
    </figure>}
    {step === 3 && <div className="plural-demo">
      {['cat','dog','fox'].map((animal,i) => <div key={animal} className="plural-row">
        <img src={'/foundations/'+animal+'.webp'} alt="" />
        <span>One {animal}</span><i aria-hidden="true">→</i>
        <b>Two <em key={i === 2 ? reveal : 0}>{i === 2 ? (reveal ? 'foxes' : '____') : animal+'s'}</em></b>
      </div>)}
    </div>}
  </article>;
}
