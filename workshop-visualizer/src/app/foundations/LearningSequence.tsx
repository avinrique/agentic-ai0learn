import type { CSSProperties } from 'react';


const books = [
  ['mini-storybook', 'Book'], ['laptop', 'Code'], ['web', 'Web page'],
];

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
        <div>{['She', 'poured', 'a', 'cup', 'of', 'tea', '.'].map((word, i) => (
          <b key={word} style={{ '--piece': i } as CSSProperties}>{word}</b>
        ))}</div>
        <span>Tokens</span>
      </div>
      <div className="learning-core"><img className="network-object" src="/logos/openai.svg" alt="" /><strong>LLM · OpenAI</strong></div>
    </div>
  );
}

export default function LearningSequence() {
  return <article className="beat learning-sequence">
    <h1>How does text reach the model?</h1>
    <GrinderFlow />
    <p className="learning-caption">A tokenizer splits the text into small pieces called tokens. The model reads those pieces in order.</p>
  </article>;
}
