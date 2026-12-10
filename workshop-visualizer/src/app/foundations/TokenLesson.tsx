import type { CSSProperties } from 'react';
import './token-lesson.css';

// These pieces preserve leading spaces and match the cl100k_base tokenizer.
const tokenExamples = [
  { pieces: ['I', ' hear', ' chir', 'ping', '.'], caption: 'Each tile is one token. “Chirping” takes two here. The period gets its own tile.' },
  { pieces: ['I', ' hear', ' roaring', '.'], caption: '“Roaring” fits in one token here. Both sentences have three words, but they use different numbers of tokens.' },
  { pieces: ['Hello', ',', ' world', '!'], caption: 'Two words, four tokens. The comma and the exclamation mark each use a token.' },
];

export function TokenLesson({ reveal }: { reveal: number }) {
  const { pieces, caption } = tokenExamples[Math.max(0, reveal - 1)];
  const split = reveal > 0;
  return <article className="beat token-lesson">
    <h1>{reveal < 2 ? 'What is a token?' : 'How many tokens here?'}</h1>
    <div className={'token-demo' + (split ? ' is-split' : '')}>
      <small>Your message</small>
      <div className={'token-line' + (reveal > 1 ? ' token-repeat' : '')} role="img" aria-label={pieces.join('')}>
        {pieces.map((piece, index) =>
          <span key={piece} aria-hidden="true" style={{ '--order': index } as CSSProperties}>{piece}</span>
        )}
      </div>
      {split && <div className="piece-count" key={reveal}>{pieces.length} tokens</div>}
    </div>
    <p key={reveal}>{split ? caption : 'Read this as one sentence. How might a model break it into pieces?'}</p>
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
