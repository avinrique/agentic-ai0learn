import type { CSSProperties } from 'react';
import './token-lesson.css';

// These pieces preserve leading spaces and match the cl100k_base tokenizer.
const sounds = [
  { pieces: ['I', ' hear', ' chir', 'ping', '.'], animal: 'bird' },
  { pieces: ['I', ' hear', ' roaring', '.'], animal: 'lion' },
];

export function TokenLesson({ reveal }: { reveal: number }) {
  const { pieces, animal } = sounds[reveal === 3 ? 1 : 0];
  const split = reveal >= 1;
  const context = reveal >= 2;
  return <article className="beat token-lesson">
    <h1>{context ? 'How does context help?' : 'What is a token?'}</h1>
    <div className={'token-demo' + (split ? ' is-split' : '')}>
      <small>{context ? 'Earlier message' : 'Your message'}</small>
      <div className="token-line" role="img" aria-label={pieces.join('')}>
        {pieces.map((piece, index) =>
          <span key={piece} aria-hidden="true" style={{ '--order': index } as CSSProperties}>{piece}</span>
        )}
      </div>
      {split && <div className="piece-count" key={pieces.length}>{pieces.length} tokens</div>}
      {context && <div className="context-ending">
        <small>One possible continuation</small>
        <div>It could be a <strong key={animal}>{animal}</strong></div>
      </div>}
    </div>
    <p key={reveal}>{[
      'Read this as one sentence. How might a model break it into pieces?',
      'Each tile is one token. “Chirping” takes two here. Even the period gets its own tile.',
      'The model uses the text so far as context. “Chirping” makes “bird” a likely next word.',
      'Change the sound to “roaring”. The same phrase now points to a different animal.',
    ][reveal]}</p>
  </article>;
}

const modelScores = [
  { parameters: '8B', score: 66.7 },
  { parameters: '70B', score: 79.3 },
  { parameters: '405B', score: 85.2 },
];

export function ModelSizes() {
  return <article className="beat model-comparison">
    <small className="model-family"><img src="/logos/meta.svg" alt="" /> Meta · Llama 3.1</small>
    <h1>How big can a model be?</h1>
    <p>A parameter is a number the model learns during training. The smallest model here has 8 billion of them.</p>
    <table className="size-scores">
      <thead><tr><th scope="col">Model size</th><th scope="col">Score on the same test</th></tr></thead>
      <tbody>{modelScores.map(({ parameters, score }, i) => <tr key={parameters}>
        <th scope="row">{parameters}</th>
        <td><div className="benchmark-result"><span aria-hidden="true"><i style={{ width: score+'%', animationDelay: i*.18+'s' }} /></span><b>{score}%</b></div></td>
      </tr>)}</tbody>
    </table>
    <p>MMLU is a multiple-choice test across many subjects. On this test, the larger models scored higher.</p>
    <a href="https://huggingface.co/meta-llama/Llama-3.1-70B#benchmark-scores" target="_blank" rel="noreferrer">Meta’s benchmark results · base models, 5-shot MMLU ↗</a>
  </article>;
}
