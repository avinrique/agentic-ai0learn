'use client';

import { useState } from 'react';
import { Picks } from './Examples';
import type { Frame } from './scenes';
import './evidence-lessons.css';

function Miniature({ object, className }: { object: string; className: string }) {
  return <img className={className} src={'/foundations/mini-' + object + '.webp'} alt="" draggable={false}/>;
}

function StationIllustration() {
  return <div className="ev-station-diorama"><svg className="ev-platform" viewBox="0 0 550 218" fill="none" aria-hidden="true">
    <g stroke="#608480" strokeWidth="3">
      <path d="M0 51 95 14h328l107 37H0Zm37-1v90m371-90v99M64 51l32-36 44 36 43-36 44 36 44-36 44 36 49-36 43 36" />
      <path d="M84 54v29" />
    </g>
    <circle cx="84" cy="101" r="16" fill="#f6dfb4" stroke="#31736e" strokeWidth="5"/>
    <path d="M84 90v11l8 4" stroke="#273d3b" strokeWidth="3" strokeLinecap="round"/>
    <path d="M0 192h550v8H0z" fill="#b6a077"/><path d="M0 201h550" stroke="#51716b" strokeWidth="5"/>
    <path d="M0 214h550" stroke="#778781" strokeWidth="2" strokeDasharray="14 7"/>
  </svg><Miniature object="train" className="ev-train-miniature"/></div>;
}

function DepartureBoard({ time }: { time: boolean }) {
  return <div className="ev-board">
    <div className="ev-board-header"><span aria-hidden="true">↗</span> Station departures</div>
    <strong className="ev-service">River Express</strong>
    <div className="ev-fields">
      <div className={time ? 'ev-field ev-read' : 'ev-field'}><span>Departure</span><b>14:20</b></div>
      <div className={time ? 'ev-field' : 'ev-field ev-read'}><span>Platform</span><b>Pending</b></div>
    </div>
  </div>;
}

function Hallucination({ step }: { step: number }) {
  const [claim, setClaim] = useState(0);
  const time = step === 2 && claim === 1;
  return <>
    {step === 2 && <Picks label="Choose a claim to verify" options={['Check platform', 'Check time']} choice={claim} onPick={setClaim}/>}
    <div className={'ev-station ev-station-' + step} aria-live={step === 2 ? 'polite' : undefined}>
      <div className="ev-voice" key={String(time)}>
        {step > 0 && <div className="ev-train-at-board"><Miniature object="train" className="ev-approaching-train"/></div>}
        <div className="ev-label">Assistant’s answer</div>
        <blockquote>{time ? <>“Your train leaves at <em>14:20.</em>”</> : <>“Your train leaves from <em>platform 7.</em>”</>}</blockquote>
        {step > 0 && <div className={'ev-verdict ' + (time ? 'ev-supported' : '')}>
          <b aria-hidden="true">{time ? '✓' : '?'}</b>{time ? 'Supported by the board' : 'Unsupported platform number'}
        </div>}
      </div>
      <div className="ev-station-prop">
        {step === 0 ? <StationIllustration/> : <DepartureBoard time={time} key={String(time)}/>}
      </div>
    </div>
  </>;
}

const captions = [
    'What would you check before walking to platform 7?',
    'The model supplied a platform number the board never gave it. Inventing a detail like this is called a hallucination.',
    'A reply the board supports would be “Your train leaves at 14:20. The platform hasn’t been announced yet.”',

];

export default function EvidenceLessons({ step, frame }: { step: number; frame: Frame }) {
  return <article className="beat ev-lesson ev-hallucination">
    <header><small>Part 6 · Hallucination</small><h1>{frame.title}</h1></header>
    <Hallucination step={step}/>
    <p className="ev-caption">{captions[step]}</p>
  </article>;
}
