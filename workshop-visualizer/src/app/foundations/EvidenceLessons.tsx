'use client';

import { useState } from 'react';
import { Picks } from './Examples';
import type { Frame, Topic } from './scenes';
import './evidence-lessons.css';

const guide = [
  { choice: 'Folding bike', prop: 'bicycle', question: 'Can I take a folding bike?', book: 'Railway handbook', section: '§4', heading: 'Bicycles', passage: 'Folded bicycles may travel in the luggage area.', answer: 'Yes. Fold it and use the luggage area.' },
  { choice: 'Lost bag', prop: 'suitcase', question: 'Where do I report a missing bag?', book: 'Railway handbook', section: '§8', heading: 'Lost luggage', passage: 'Report lost luggage at the station service desk.', answer: 'Go to the station service desk.' },
  { choice: 'Library book', prop: 'handbook', question: 'How long can I renew my book?', book: 'Library guide', section: '§2', heading: 'Renewals', passage: 'A renewal adds seven days.', answer: 'Renewing your book gives you seven more days.' },
];
type Passage = (typeof guide)[number];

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

function OpenBook({ index }: { index: boolean }) {
  return <div className={'ev-book ' + (index ? 'ev-index' : 'ev-open')} aria-label="Railway handbook">
    <div className="ev-leaf">
      <div className="ev-label">Railway handbook</div>
      {index ? <>
        <Miniature object="handbook" className="ev-handbook-miniature"/>
      </> : <>
        <strong>{guide[1].section} · {guide[1].heading}</strong>
        <q>{guide[1].passage}</q>
      </>}
    </div>
    <div className="ev-leaf ev-facing">
      {!index && <i className="ev-turning-leaf" aria-hidden="true"/>}
      <div className="ev-label">{index ? 'Contents' : 'Matched passage'}</div>
      {index ? <div className="ev-contents">
        <i className="ev-search-lens" aria-hidden="true"/>
        {[guide[0], guide[1]].map(item => <div key={item.section}><b>{item.section}</b>{item.heading}</div>)}
      </div> : <>
        <strong>{guide[0].section} · {guide[0].heading}</strong>
        <q><mark>{guide[0].passage}</mark></q>
      </>}
    </div>
  </div>;
}

function SourcedReply({ item }: { item: Passage }) {
  return <div className="ev-sourced" key={item.choice}>
    <div className="ev-extract">
      <div className="ev-label">Passage in the prompt</div>
      <strong>{item.book} <b>{item.section}</b></strong>
      <q>{item.passage}</q>
    </div>
    <div className="ev-cite-link" aria-hidden="true"><i/></div>
    <div className="ev-reply">
      <div className="ev-label">Assistant’s answer</div>
      <blockquote>{item.answer} <b aria-label={'Source ' + item.section}>{item.section}</b></blockquote>
    </div>
  </div>;
}

function Retrieval({ step }: { step: number }) {
  const [choice, setChoice] = useState(0);
  const item = step === 2 ? guide[choice] : guide[0];
  return <>
    {step === 2 && <Picks label="Choose a question" options={guide.map(passage => passage.choice)} choice={choice} onPick={setChoice}/>}
    <div className={'ev-archive ev-archive-' + step} aria-live={step === 2 ? 'polite' : undefined}>
      <div className="ev-question" key={item.choice}>
        <div className="ev-question-prop"><Miniature object={item.prop} className={'ev-object ev-object-' + item.prop}/></div>
        <div className="ev-question-text"><div className="ev-label">Question</div><strong>{item.question}</strong></div>
      </div>
      {step === 2 ? <SourcedReply item={item}/> : <OpenBook index={step === 0}/>}
      {step === 1 && <div className="ev-attachment">
        <span aria-hidden="true">↳</span> Sent to the model <b>Question + §4</b>
      </div>}
    </div>
  </>;
}

const captions = {
  hallucination: [
    'What would you check before walking to platform 7?',
    'The model supplied a platform number the board never gave it. Inventing a detail like this is called a hallucination.',
    'Pick a claim. Which field on the board would you use to check it?',
  ],
  rag: [
    'With RAG, an app finds something for the model to read before it answers. For this bike question, where would you look in the guide?',
    'Both passages mention luggage. The app adds the bicycle passage to the question so the model can read it.',
    'RAG means searching for a passage, adding it to the question, then using it to write an answer. Follow the section number to check the reply.',
  ],
};

export default function EvidenceLessons({ topic, step, frame }: { topic: Topic; step: number; frame: Frame }) {
  const lesson = topic.id === 'rag' ? 'rag' : 'hallucination';
  return <article className={'beat ev-lesson ev-' + lesson}>
    <header><small>{topic.name}</small><h1>{frame.title}</h1></header>
    {lesson === 'rag' ? <Retrieval step={step}/> : <Hallucination step={step}/>}
    <p className="ev-caption">{captions[lesson][step]}</p>
  </article>;
}
