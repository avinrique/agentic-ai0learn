import type { CSSProperties } from 'react';

import { learningBeats } from './scenes';

const books = [
  ['dictionary', 'Book'], ['laptop', 'Code'], ['web', 'Web page'],
];

export default function LearningSequence({ reveal }: { reveal: number }) {
  const [heading, caption] = learningBeats[reveal];
  return (
    <article className={'beat learning-sequence learning-phase-' + reveal}>
      <h1>{heading}</h1>
      <div className="learning-stage">
        <section className="learning-input">
          <small>{reveal === 4 ? 'New sentence' : reveal === 0 || reveal === 3 ? 'Practice text' : 'From the book'}</small>
          {reveal === 0 || reveal === 3 ? (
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
        <div className="learning-core">
          <div className="layer-camera" aria-hidden="true"><div className="layer-stack" key={reveal}>
            {[0, 1, 2, 3].map(layer => <i key={layer} style={{ '--layer': layer } as CSSProperties} />)}
          </div></div>
          <strong>Language model</strong>
        </div>
        <div className="learning-link outgoing" aria-hidden="true"><i key={reveal} /></div>
        <section className="learning-result" key={reveal}>
          <small>{['Practice line', 'Model’s guess', 'Learning from this line', 'Inside Llama 3 8B', 'One possible next token'][reveal]}</small>
          {reveal === 0 ? <blockquote>“She poured a cup of tea.”</blockquote>
            : reveal === 1 ? <strong>coffee</strong>
            : reveal === 2 ? <><strong>tea ↑</strong><span>More likely next time</span></>
            : reveal === 3 ? <><strong>8 billion</strong><span>parameters</span></>
            : <strong>door</strong>}
        </section>
      </div>
      <p className="learning-caption" key={heading}>{caption}</p>
    </article>
  );
}
