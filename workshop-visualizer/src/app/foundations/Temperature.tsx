import { useState } from 'react';
import Image from 'next/image';
import type { CSSProperties } from 'react';
import type { Frame } from './scenes';
import { Picks } from './Examples';
import './sampling.css';

const examples = [
  { name: 'Breakfast', start: 'I spread my toast with', words: ['butter', 'jam', 'honey'], weights: [.68, .22, .10], setting: 'bread', objects: ['butter', 'jar', 'honey-pot'] },
  { name: 'Bedtime', start: 'Before bed, I read a', words: ['book', 'comic', 'poem'], weights: [.78, .15, .07], setting: 'crescent-moon', objects: ['open-book', 'blue-book', 'scroll'] },
  { name: 'Dragon story', start: 'The dragon guarded the', words: ['treasure', 'castle', 'eggs'], weights: [.57, .29, .14], setting: 'dragon', objects: ['gem-stone', 'castle', 'egg'] },
];

const symbols = ['●', '◆', '▲'];
const colors = ['#a9cddb', '#f1aa74', '#e4d58f'];
type Props = { step: number; example: number; onExample: (i: number) => void; frame: Frame };
type Draw = { index: number; angle: number };

function Illustration({ art, className = '' }: { art: string; className?: string }) {
  return <Image unoptimized src={'/foundations/sampling-' + art + '.webp'}
    className={className} width={256} height={256} alt="" draggable={false}/>;
}

function EndingObject({ art }: { art: string }) {
  return <span className={'sw-object sw-object-' + art}>
    <Illustration art={art}/>
    {art === 'jar' && <Illustration art="strawberry" className="sw-jar-label"/>}
    {art === 'blue-book' && <span className="sw-comic-cover">★</span>}
  </span>;
}

function SentenceScene({ example, ending, drawNumber }: { example: number; ending: number | null | undefined; drawNumber: number }) {
  const { setting, objects } = examples[example];
  return <div key={setting} className={'sw-picture sw-setting-' + setting} aria-hidden="true">
    <div className="sw-landscape"><i/><i/></div>
    <div className="sw-stage-floor"/>
    <Illustration art={setting} className="sw-setting-prop"/>
    {ending != null && <div key={ending + '-' + drawNumber} className="sw-chosen-prop"><EndingObject art={objects[ending]}/></div>}
  </div>;
}

const lowTemperature = .45;
const highTemperature = 1.65;

function wordChances(weights: number[], temperature: number) {
  const scaled = weights.map(weight => Math.pow(weight, 1 / temperature));
  const total = scaled.reduce((a, b) => a + b, 0);
  return scaled.map(weight => weight / total);
}

function selectEnding(odds: number[], sample: number) {
  return sample < odds[0] ? 0 : sample < odds[0] + odds[1] ? 1 : 2;
}

function chanceLabel(p: number) {
  const percent = p * 100;
  if (percent < .1) return '<0.1%';
  if (percent > 99.9) return '>99.9%';
  return Number(percent.toFixed(1)) + '%';
}

function Wheel({ odds, angle, drawn }: { odds: number[]; angle: number; drawn: boolean }) {
  const boundaries = [0, odds[0], odds[0] + odds[1], 1];
  const sectors = colors.map((color, i) => color + ' ' + boundaries[i] + 'turn ' + boundaries[i + 1] + 'turn');
  return <div className="sw-wheel-frame" aria-hidden="true">
    <div className="sw-wheel" style={{ backgroundImage: 'conic-gradient(' + sectors.join(',') + ')' }}>
      {odds.map((oddsForWord, i) => {
        if (oddsForWord < .065) return null;
        const mid = (boundaries[i] + oddsForWord / 2) * Math.PI * 2;
        return <i key={i} style={{ left: (50 + 35 * Math.sin(mid)) + '%', top: (50 - 35 * Math.cos(mid)) + '%' }}>{symbols[i]}</i>;
      })}
      <div className="sw-pointer" style={{ transform: 'rotate(' + angle + 'deg)', opacity: drawn ? 1 : 0 }}><span/></div>
      <div className="sw-hub"/>
    </div>
  </div>;
}

function CompareTemperatures({ example }: { example: number }) {
  const [samples, setSamples] = useState<number[]>([]);
  const [run, setRun] = useState(0);
  const { words, weights } = examples[example];

  function compare() {
    setSamples(Array.from({ length: 10 }, () => Math.random()));
    setRun(n => n + 1);
  }

  return <section className="sw-instrument sw-comparison" aria-label="Compare ten completions at each temperature">
    {[lowTemperature, highTemperature].map((temperature, i) => {
      const odds = wordChances(weights, temperature);
      return <section className="sw-trial" key={temperature}>
        <h2>{i === 0 ? 'Low' : 'High'} temperature <span>{temperature}</span></h2>
        <div className="sw-trial-chance">
          <span aria-hidden="true"><i style={{ width: odds[0] * 100 + '%' }}/></span>
          <b>{chanceLabel(odds[0])} chance of “{words[0]}”</b>
        </div>
        {samples.length > 0 && <ol key={run} aria-label="Ten sampled endings">
          {samples.map((sample, index) => {
            const word = selectEnding(odds, sample);
            return <li key={index} style={{ '--sw-color': colors[word], animationDelay: index * 65 + 'ms' } as CSSProperties}>{words[word]}</li>;
          })}
        </ol>}
      </section>;
    })}
    <button type="button" className="sw-draw" onClick={compare}>{samples.length ? 'Try ten more' : 'Run both 10 times'}</button>
    <span role="status" className="sr-only">{run > 0 && 'Comparison ' + run + ' complete. Ten endings shown for each temperature.'}</span>
  </section>;
}

export default function Temperature({ step, example, onExample, frame }: Props) {
  const [value, setValue] = useState(step === 1 ? lowTemperature : highTemperature);
  const [draws, setDraws] = useState<Draw[]>([]);
  const [guess, setGuess] = useState<number | null>(null);
  const { start, words, weights } = examples[example];
  const odds = wordChances(weights, value);
  const latest = draws[draws.length - 1];
  const ending = step === 0 ? guess : latest?.index;

  function draw(count: number) {
    const samples = Array.from({ length: count }, () => Math.random());
    setDraws(prior => {
      const turns = Math.floor((prior[prior.length - 1]?.angle ?? 0) / 360);
      const batch = samples.map(sample => ({
        index: selectEnding(odds, sample),
        angle: (turns + 1 + sample) * 360,
      }));
      return [...prior, ...batch];
    });
  }

  return <article className={'beat sw-lesson sw-phase-' + step}>
    <div className="sw-copy">
      <small>Part 2 · Temperature</small><h1>{frame.title}</h1>
      <Picks label="Choose a sentence" choice={example} options={examples.map(e => e.name)} onPick={i => { onExample(i); setGuess(null); setDraws([]); }}/>
      <SentenceScene example={example} ending={ending} drawNumber={draws.length}/>
      <div className="sw-sentence" aria-live="polite">{start}{' '}
        <em key={example + '-' + (step === 0 ? guess : draws.length)}>{ending == null ? '____' : words[ending] + '.'}</em>
      </div>
      <p>{step === 0 ? frame.caption : step === 3 ? 'Run the same prompt ten times at each setting. Which ending repeats most? Try again to see how the mix varies.' : value < .8 ? 'Temperature changes the chances of the next token. At a low setting, the favorite takes up more of the wheel.' : value > 1.2 ? 'Turn up the temperature and the smaller slices grow. The model is more likely to pick a less common ending.' : 'Each slice shows a word’s chance on one draw. Move the slider and watch the slices change.'}</p>
    </div>
    {step === 0 ? <section className="sw-fork" aria-label="Finish the sentence">
      <div className="sw-fork-title">Which ending fits?</div>
      <div className="sw-fork-lines" aria-hidden="true"><i/><i/><i/></div>
      <div className="sw-word-options" role="group" aria-label="Pick an ending">
        {words.map((word, index) => <button type="button" key={word} aria-pressed={guess === index}
          onClick={() => setGuess(index)} style={{ '--sw-color': colors[index] } as CSSProperties}><span aria-hidden="true"><EndingObject art={examples[example].objects[index]}/></span>{word}</button>)}
      </div>
    </section> : step === 3 ? <CompareTemperatures key={example} example={example}/> : <section className="sw-instrument" aria-label="Next-word sampling wheel">
      <div className="sw-console-title">Draw the next word <span>Example probabilities</span></div>
      <div className="sw-readout">
        <Wheel odds={odds} angle={latest?.angle ?? 0} drawn={!!latest}/>
        <ul className="sw-odds" aria-label="Word probabilities">{words.map((word, i) =>
          <li key={word} style={{ '--sw-color': colors[i] } as CSSProperties}>
            <div><i aria-hidden="true">{symbols[i]}</i><b>{word}</b><span>{chanceLabel(odds[i])}</span></div>
            <div className="sw-track" aria-hidden="true"><i style={{ width: odds[i] * 100 + '%' }}/></div>
          </li>)}</ul>
      </div>
      <div className="sw-settings">
        <label>Temperature <output>{value.toFixed(2)}</output>
          <input aria-label="Temperature" type="range" min=".25" max="2" step=".05" value={value}
            onKeyDown={event => { if (['ArrowLeft', 'ArrowRight', 'PageUp', 'PageDown'].includes(event.key)) event.stopPropagation(); }}
            onChange={event => { setValue(Number(event.target.value)); setDraws([]); }}/>
        </label>
        <div className="sw-actions">
          <button type="button" className="sw-draw" onClick={() => draw(1)}>Draw next word</button>
          <button type="button" onClick={() => draw(10)}>Draw 10 times</button>
        </div>
      </div>
      <div className="sw-history" role="status"><span>{draws.length ? 'Latest words' : 'Recent draws'}</span>
        {latest ? <ol>{draws.slice(-5).map((item, i) => <li key={draws.length - Math.min(5, draws.length) + i}>{words[item.index]}</li>)}</ol> : <i>Awaiting first draw</i>}
      </div>
      {draws.length > 0 && <div className="sw-totals" role="status">
        <b>{draws.length} {draws.length === 1 ? 'draw' : 'draws'}</b>
        {words.map((word, i) => <span key={word}>{word} × {draws.filter(item => item.index === i).length}</span>)}
      </div>}
    </section>}
  </article>;
}
