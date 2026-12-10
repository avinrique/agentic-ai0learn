import { useState, type CSSProperties } from 'react';
import { Picks } from './Examples';
import './lunch-retrieval.css';

const examples = [
  { question: 'What time is lunch?', time: '1:00 PM', where: false },
  { question: 'Where can I eat lunch?', time: '1:00 PM', where: true },
  { question: 'What time is lunch?', time: '1:30 PM', where: false },
];

function LunchTray() {
  return <div className="lunch-tray" aria-hidden="true">
    <div className="lunch-plate"><img src="/foundations/sampling-bread.webp" alt=""/><img src="/foundations/sampling-strawberry.webp" alt=""/></div>
    <img className="lunch-cup" src="/foundations/tea.webp" alt=""/>
  </div>;
}

export default function LunchRetrieval({step, practice = false}:{step:number; practice?:boolean}) {
  const [choice,setChoice] = useState(0);
  const explore = practice && step === 5;
  const example = practice ? (explore ? choice : Number(step >= 3)) : (step >= 3 ? 2 : 0);
  const {question, time, where} = examples[example];
  const searching = step === 1 || step === 3;
  const answering = step === 2 || step === 4 || explore;
  const updated = example === 2;
  const documents = [
    { title: 'Workshop timetable', page: 'p. 1', rows: ['10:00 AM · Welcome', time + ' · Lunch', '3:00 PM · Group activity'] },
    { title: 'Workshop rules', page: 'p. 2', rows: ['Wear your name badge.', 'Eat lunch in the dining hall.', 'Return your tray after lunch.'] },
  ];
  const match = documents[where ? 1 : 0];
  const answer = where ? 'You can eat lunch in the dining hall.' : 'Lunch starts at ' + time + '.';
  const heading = practice
    ? ['Which page gives the time?', 'Search the timetable and rules.', 'The timetable gives us the time.', 'Where can I eat lunch?', 'The rule gives us the place.', 'Try another lunch question.'][step]
    : ['What is RAG?', 'Search the timetable and rules.', 'Lunch starts at 1:00 PM.', 'Lunch moved. Ask again.', 'The answer changes to 1:30 PM.'][step];
  return <article className="beat lunch-lesson">
    <header><small>RAG · Retrieval-augmented generation</small><h1>{heading}</h1></header>
    {explore && <Picks label="Choose a lunch example" options={['Lunch time','Lunch location','Updated timetable']} choice={choice} onPick={setChoice}/>}
    {step === 0 ? <>
      <div className="lunch-opening"><LunchTray/><div><small>A workshop attendee asks</small><blockquote>{question}</blockquote></div></div>
      <p>{practice ? 'The workshop guide contains a timetable and a page of rules. Which would tell you when lunch starts?' : 'RAG lets a language model look up information with help from an app. Let’s find the answer in the workshop guide.'}</p>
    </> : <>
      <div className="lunch-question"><small>Question</small><strong>{question}</strong></div>
      {searching && <div className="lunch-files" key={example}>
        {documents.map((doc, d) => <section className="lunch-file" key={doc.title}>
          <small>Workshop guide.pdf · {doc.page}</small><h2>{doc.title}{updated && d === 0 ? ' · updated' : ''}</h2>
          <ul>{doc.rows.map((row,i)=><li key={i} className={doc === match && i === 1 ? 'lunch-hit' : ''} style={{'--scan-delay':(.18 + d*.73 + i*.23)+'s'} as CSSProperties}>{row}</li>)}</ul>
        </section>)}
      </div>}
      {answering && <div className="lunch-delivery" key={example} aria-live="polite">
        <section className="lunch-paper"><small>{match.title} · {match.page}</small><q>{match.rows[1]}</q></section>
        <div className="lunch-transfer"><span aria-hidden="true">→</span><img src="/foundations/mini-network.webp" alt=""/><strong>Language model</strong></div>
        <section className="lunch-reply"><small>Answer</small><strong>{answer}</strong><span>Source · Workshop guide, {match.page}</span></section>
      </div>}
      <p>{searching ? (updated ? 'The organizer has updated the timetable. Run the same search and look at the new lunch entry.' : where ? 'Both pages mention lunch. Only the rule tells us where to eat.' : 'Both pages mention lunch. Only the timetable tells us when it starts.')
        : updated ? 'Same question, same model. The new time comes from the updated timetable.' : 'The app sends the highlighted line with the question. The model uses that line to write its answer.'}</p>
    </>}
  </article>;
}
