import type { CSSProperties } from 'react';

import { learningBeats } from './scenes';

const books = [
  ['mini-storybook', 'Book'], ['laptop', 'Code'], ['web', 'Web page'],
];

function ModelIcon({ llama = false }: { llama?: boolean }) {
  return <div className="learning-core">
    <img className="network-object" src={llama ? '/logos/meta.svg' : '/logos/openai.svg'} alt="" />
    <strong>{llama ? 'Llama · Meta' : 'LLM · OpenAI'}</strong>
  </div>;
}

function GrinderFlow() {
  return (
    <div className="grind-flow">
      <div className="grind-motion" aria-hidden="true">
        {books.map(([asset],i) => <img key={asset} src={'/foundations/'+asset+'.webp'} style={{'--source': i} as CSSProperties} alt="" />)}
        <i>cup</i>
      </div>
      <div className="grind-feed">
        <div className="grind-docs">{books.map(([image, label]) => (
          <figure key={label}><img src={'/foundations/' + image + '.webp'} alt="" /><figcaption>{label}</figcaption></figure>
        ))}</div>
        <q>She poured a cup of tea.</q>
      </div>
      <div className="grind-path" aria-hidden="true"><i /></div>
      <div className="grind-station">
        <div className="grind-machine" aria-hidden="true">
          <img src="/foundations/mini-grinder.webp" alt="" />

        </div>
        <strong>Text grinder</strong>
      </div>
      <div className="grind-belt">
        <div>{['She', 'poured', 'a', 'cup', 'of'].map((word, i) => (
          <b key={word} style={{ '--piece': i } as CSSProperties}>{word}</b>
        ))}</div>
        <span>Tokens</span>
      </div>
      <ModelIcon />
    </div>
  );
}

export default function LearningSequence({ reveal }: { reveal: number }) {
  const [heading, caption] = learningBeats[reveal];
  return (
    <article className={'beat learning-sequence learning-phase-' + reveal}>
      <h1>{heading}</h1>
      {reveal === 0 ? <GrinderFlow /> : <div className="learning-stage">
        <section className="learning-input">
          <small>{reveal === 4 ? 'New sentence' : reveal === 3 ? 'Practice text' : 'From the book'}</small>
          {reveal === 3 ? (
            <div className="learning-sources">{books.map(([image, label]) => (
              <figure key={label}><img src={'/foundations/' + image + '.webp'} alt="" /><figcaption>{label}</figcaption></figure>
            ))}</div>
          ) : (
            <div className="learning-excerpt">
              {reveal === 4 ? 'Please close the' : 'She poured a cup of'}{' '}
              <b className={reveal === 2 ? 'uncovered' : 'covered'}>{reveal === 2 ? 'tea' : '____'}</b>
            </div>
          )}
        </section>
        <div className="learning-link" aria-hidden="true"><i key={reveal} /></div>
        <ModelIcon key={reveal} llama={reveal === 3} />
        <div className="learning-link outgoing" aria-hidden="true"><i key={reveal} /></div>
        <section className="learning-result" key={reveal}>
          <small>{['Practice line', 'Model’s guess', 'Learning from this line', 'Inside Llama 3 8B', 'One possible next token'][reveal]}</small>
          {reveal !== 3 && <img className="guess-object" src={'/foundations/'+['','coffee','tea','','door'][reveal]+'.webp'} alt="" />}
          {reveal === 1 ? <strong>coffee</strong>
            : reveal === 2 ? <><strong>tea ↑</strong><span>More likely next time</span></>
            : reveal === 3 ? <><strong>8 billion</strong><span>parameters</span></>
            : <strong>door</strong>}
        </section>
      </div>}
      <p className="learning-caption" key={heading}>{caption}</p>
    </article>
  );
}
