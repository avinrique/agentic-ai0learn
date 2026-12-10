import { useState } from 'react';
import { applyTemperature, pct } from './playgrounds/temperatureData';
import './workshop-scenes.css';

const names = [
  { label: 'Daily', base: 80, color: '#95dace' },
  { label: 'Copper', base: 20, color: '#ffc483' },
];

export default function TemperatureOpening({ purpose }: { purpose: boolean }) {
  const [setting, setSetting] = useState(1);
  const odds = applyTemperature(names, setting);
  return <section className="visual-board coffee-board">
    <div className="visual-lead"><small>{purpose ? 'Two jobs for the same model' : 'Next-token prediction'}</small>
      <h2>{purpose ? 'When do you want a different answer?' : 'What is temperature?'}</h2>
      <p>{purpose ? 'A geography question has a fixed answer. Naming a coffee shop calls for several possibilities. How can we control how much the replies vary?' : 'Temperature controls how strongly the next-token draw favors the highest-scoring option.'}</p>
    </div>
    {purpose ? <div className="purpose-pair">
      <div><small>Answer a fact</small><q>What is the capital of France?</q><strong>Paris.</strong><p>The answer should stay consistent.</p></div>
      <div><small>Brainstorm names</small><q>Suggest a name for my coffee shop.</q><strong>The Daily Grind <i>·</i> The Copper Kettle</strong><p>Several different answers can work.</p></div>
    </div> : <div className="choice-lab"><small>Illustrative coffee-shop names</small><h3>The <em>_____</em> Café</h3>
      <div className="visual-switch" role="group" aria-label="Temperature presets">{[0.5,1,2].map(t=><button key={t} aria-pressed={t===setting} onClick={()=>setSetting(t)}>T = {t}</button>)}</div>
      <div aria-live="polite">{names.map((word,i)=><div className="token-odds" key={word.label}><b>{word.label}</b><span><i style={{width:odds[i]*100+'%',background:word.color}} /></span><strong>{pct(odds[i])}</strong></div>)}</div>
      <p>{setting===1?'At T = 1, Daily is four times as likely as Copper.':setting<1?'Cooling sharpens the odds. Daily is now sixteen times as likely.':'Heating flattens the odds. Daily is now only twice as likely.'}</p>
    </div>}
  </section>;
}
