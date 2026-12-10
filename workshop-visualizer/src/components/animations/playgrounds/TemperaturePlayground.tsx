'use client';
import { Switches } from '../foundation-lessons/LessonFilm';
import { useMemo, useState } from 'react';
import { TEMP_EXAMPLES, applyTemperature, applyTopP, pct } from './temperatureData';



// Small seeded random generator so each "Sample 10 times" run is repeatable.
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface SampleRun {
  id: number;
  picks: number[];
  T: number;
  p: number;
}

export default function TemperaturePlayground({shortlistOnly = false}: {shortlistOnly?: boolean}) {
  const [exIdx, setExIdx] = useState(shortlistOnly ? 1 : 0);
  const [T, setT] = useState(shortlistOnly ? 1 : 0.7);
  const [topP, setTopP] = useState(shortlistOnly ? 0.8 : 1);
  const [run, setRun] = useState<SampleRun | null>(null);
  const [runCount, setRunCount] = useState(0);

  const ex = TEMP_EXAMPLES[exIdx];
  const afterTemp = useMemo(() => applyTemperature(ex.tokens, T), [ex, T]);
  const { probs, kept } = useMemo(() => applyTopP(afterTemp, topP), [afterTemp, topP]);


  const sample10 = () => {
    const next = runCount + 1;
    const rand = mulberry32(next * 7919 + exIdx * 104729);
    const picks: number[] = [];
    for (let k = 0; k < 10; k++) {
      const r = rand();
      let acc = 0;
      let chosen = probs.length - 1;
      for (let i = 0; i < probs.length; i++) {
        acc += probs[i];
        if (r < acc) { chosen = i; break; }
      }
      // Skip zero-probability words (float safety).
      if (probs[chosen] === 0) chosen = probs.indexOf(Math.max(...probs));
      picks.push(chosen);
    }
    setRunCount(next);
    setRun({ id: next, picks, T, p: topP });
  };

  const distinct = run ? new Set(run.picks).size : 0;
  const stopKeys = (e: React.KeyboardEvent) => e.stopPropagation();

  return <>
    <Switches label="Sampling prompt" items={TEMP_EXAMPLES.map(e=>e.chip)} value={exIdx}
      choose={i=>{setExIdx(i);setRun(null);}}/>
    <div className="temp-spread"><div className="temp-console"><small>Prompt</small><h3>{ex.prompt} ____</h3>
      {!shortlistOnly && <label className="temp-slider">Temperature <output>{T.toFixed(2)}</output>
        <input aria-label="Temperature" type="range" min="0" max="2" step=".05" value={T} onKeyDown={stopKeys}
          onChange={e=>{setT(Number(e.target.value));setRun(null);}}/></label>}
      <label className="temp-slider">Top-p cutoff <output>{topP.toFixed(2)}</output>
        <input aria-label="Top-p cutoff" type="range" min=".05" max="1" step=".05" value={topP} onKeyDown={stopKeys}
          onChange={e=>{setTopP(Number(e.target.value));setRun(null);}}/></label>
      {shortlistOnly && <p>At T = 1, keep the highest-ranked tokens until their combined probability reaches {pct(topP)}.</p>}
      <button onClick={sample10}>Sample 10 times</button></div>
      <div className="temp-console"><small>Chance after the cutoff · {kept.filter(Boolean).length} tokens kept</small>
        <div className="temp-bars">{ex.tokens.map((token,i)=><div data-kept={kept[i]} key={token.label}><b>{token.label}</b><span><i style={{width:probs[i]*100+'%',background:token.color}}/></span><output>{pct(probs[i])}</output></div>)}</div>
        {run && <div key={run.id} role="status"><div className="temp-slips">{run.picks.map((i,n)=><span key={n} style={{animationDelay:n*.07+'s'}}>{ex.tokens[i].label}</span>)}</div><small>{distinct} distinct {distinct===1?'token':'tokens'} in this run</small></div>}
      </div></div></>;
}
