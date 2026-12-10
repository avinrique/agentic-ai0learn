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
  const example = practice ? (explore ? choice : Number(step >= 3)) : 0;
  const {time, where} = examples[example];
  const question = practice ? examples[example].question : 'What time is lunch at Cedar Works today?';
  const guide = practice ? 'Workshop guide' : 'Cedar Works staff guide';
  const searching = (practice && step === 1) || step === 3;
  const answering = (practice && step === 2) || step === 4 || explore;
  const updated = example === 2;
  const documents = [
    { title: 'Workshop timetable', page: 'p. 1', rows: ['10:00 AM · Welcome', time + ' · Lunch', '3:00 PM · Group activity'] },
    { title: 'Workshop rules', page: 'p. 2', rows: ['Wear your name badge.', 'Eat lunch in the dining hall.', 'Return your tray after lunch.'] },
  ];
  const match = documents[where ? 1 : 0];
  const answer = where ? 'You can eat lunch in the dining hall.' : 'Lunch starts at ' + time + '.';
  const heading = practice
    ? ['Which page gives the time?', 'Search the timetable and rules.', 'The timetable gives us the time.', 'Where can I eat lunch?', 'The rule gives us the place.', 'Try another lunch question.'][step]
    : ['Can an LLM answer a company question?', 'The model needs a source.', 'Give the app the company PDF.', 'Search the timetable and rules.', 'What is RAG?'][step];
  return <article className="beat lunch-lesson">
    <header><small>{practice || step === 4 ? 'RAG · Retrieval-augmented generation' : 'Cedar Works · Fictional company'}</small><h1>{heading}</h1></header>
    {explore && <Picks label="Choose a lunch example" options={['Lunch time','Lunch location','Updated timetable']} choice={choice} onPick={setChoice}/>}
    {step === 0 ? <>
      <div className="lunch-opening"><LunchTray/><div><small>{practice ? 'A workshop attendee asks' : 'A new employee asks'}</small><blockquote>{question}</blockquote></div></div>
      <p>{practice ? 'The workshop guide contains a timetable and a page of rules. Which would tell you when lunch starts?' : 'Today’s lunch schedule is in a private company guide. So far, the model has only received the question.'}</p>
    </> : <>
      <div className="lunch-question"><small>Question</small><strong>{question}</strong></div>
      {!practice && step === 1 && <div className="company-evidence"><img src="/foundations/mini-network.webp" alt="Language model"/><section className="lunch-reply"><small>LLM with the question alone</small><strong>“I don’t have today’s Cedar Works schedule. Can you share it?”</strong></section></div>}
      {!practice && step === 2 && <div className="company-evidence"><img src="/foundations/mini-handbook.webp" alt="Company handbook"/><section className="lunch-paper"><small>Attached PDF</small><h2>Cedar Works staff guide</h2><div>Page 1 · Today’s timetable</div><div>Page 2 · Workshop rules</div></section></div>}
      {searching && <div className="lunch-files" key={example}>
        {documents.map((doc, d) => <section className="lunch-file" key={doc.title}>
          <small>{guide}.pdf · {doc.page}</small><h2>{doc.title}{updated && d === 0 ? ' · updated' : ''}</h2>
          <ul>{doc.rows.map((row,i)=><li key={i} className={doc === match && i === 1 ? 'lunch-hit' : ''} style={{'--scan-delay':(.18 + d*.73 + i*.23)+'s'} as CSSProperties}>{row}</li>)}</ul>
        </section>)}
      </div>}
      {answering && <div className="lunch-delivery" key={example} aria-live="polite">
        <section className="lunch-paper"><small>{match.title} · {match.page}</small><q>{match.rows[1]}</q></section>
        <div className="lunch-transfer"><span aria-hidden="true">→</span><img src="/foundations/mini-network.webp" alt=""/><strong>Language model</strong></div>
        <section className="lunch-reply"><small>Answer</small><strong>{answer}</strong><span>Source · {guide}, {match.page}</span></section>
      </div>}
      <p>{!practice && step === 1 ? 'The model can write a plausible time, but it needs the company schedule to give a reliable answer.' : !practice && step === 2 ? 'The app can now search the PDF for the employee’s question.' : !practice && step === 4 ? 'This is retrieval-augmented generation. The app finds the relevant line and sends it with the question. The same LLM uses that evidence to answer.' : searching ? (updated ? 'The organizer has updated the timetable. Run the same search and look at the new lunch entry.' : where ? 'Both pages mention lunch. Only the rule tells us where to eat.' : 'Both pages mention lunch. Only the timetable tells us when it starts.')
        : updated ? 'Same question, same model. The new time comes from the updated timetable.' : 'The app sends the highlighted line with the question. The model uses that line to write its answer.'}</p>
    </>}
  </article>;
}
