import { countTokens } from 'gpt-tokenizer/encoding/cl100k_base';

const samples = ['I hear chirping.', 'Hello, world!', 'Tea ☕', 'నమస్తే!'];
const plainText = { disallowedSpecial: new Set<string>() };

type Props = { text: string; onTextChange: (text: string) => void; onContinue: () => void };

export default function TokenPlayground({ text, onTextChange, onContinue }: Props) {
  const count = countTokens(text, plainText);
  return <article className="beat token-lesson token-playground">
    <h1>Token playground</h1>
    <div className="token-demo playground-panel">
      <div>
        <label htmlFor="playground-sentence">Type or paste a sentence</label>
        <textarea id="playground-sentence" rows={2} value={text} onChange={e => onTextChange(e.target.value)}/>
      </div>
      <output htmlFor="playground-sentence" aria-live="polite" aria-atomic="true">
        <b key={count}>{count.toLocaleString('en-US')}</b> {count === 1 ? 'token' : 'tokens'}
      </output>
    </div>
    <div className="playground-examples" role="group" aria-label="Try an example">
      {samples.map(sample => <button type="button" key={sample} onClick={() => onTextChange(sample)}>{sample}</button>)}
    </div>
    <p>Try deleting the period or adding an emoji. This counter uses the cl100k_base tokenizer.</p>
    <button className="playground-continue" type="button" onClick={onContinue}>Continue →</button>
  </article>;
}
