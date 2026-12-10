import { useEffect, useState, type CSSProperties } from 'react';
import { applyTemperature, pct, TEMP_EXAMPLES } from './playgrounds/temperatureData';
import './film-scenes.css';

const names = [
  { label: 'Daily', base: 80, color: '#78d9c2' },
  { label: 'Copper', base: 20, color: '#ffb977' },
];

function Purpose() {
  const [take, setTake] = useState(0);
  return <section className="lesson-film temperature-film"><div className="film-inner">
    <header className="film-heading"><small>Temperature</small><h2>When do you want a different answer?</h2></header>
    <div className="photo-pair" key={take}>{[
      { photo: 'paris', prompt: 'What is the capital of France?', replies: ['Paris', 'Paris', 'Paris'] },
      { photo: 'cafe', prompt: 'Suggest a name for my coffee shop.', replies: ['Daily Grind', 'Copper Kettle', 'Morning Ritual'] },
    ].map(card => <figure key={card.photo} className="scene-photo">
      <img src={'/temperature/' + card.photo + '.webp'} alt="" />
      <figcaption><h3>{card.prompt}</h3><div className="answer-strips">{card.replies.map((text,i) =>
        <span key={i} style={{animationDelay:(.4 + i*.74)+'s'}}><i>0{i+1}</i>{text}</span>)}</div></figcaption>
    </figure>)}</div>
    <footer className="film-footer"><p>Ask three times. A fact should stay consistent. For café names, variety helps.</p>
      <button onClick={()=>setTake(t=>t+1)}>↻ Replay replies</button></footer>
  </div></section>;
}

function CafeDial() {
  const [setting,setSetting] = useState(1);
  const odds = applyTemperature(names,setting);
  return <section className="lesson-film temperature-film"><div className="film-inner">
    <header className="film-heading"><small>Next-token prediction</small><h2>What is temperature?</h2></header>
    <div className="dial-stage">
      <div className="cafe-window"><img src="/temperature/cafe.webp" alt="" /><div className="hanging-sign"><small>Name this café</small><h3>The ____ Café</h3></div></div>
      <div className="dial-controls"><div className="dial-gauge" aria-hidden="true"><i style={{transform:'rotate('+(-65+setting*62)+'deg)'}}/></div>
        <div className="film-buttons" role="group" aria-label="Temperature presets">{[.5,1,2].map(t=><button key={t} aria-pressed={setting===t} onClick={()=>setSetting(t)}>T = {t}</button>)}</div>
        <div className="odds-ribbon" aria-hidden="true">{names.map((n,i)=><i key={n.label} style={{width:odds[i]*100+'%',background:n.color}}/>)}</div>
        <div className="odds-key" aria-live="polite">{names.map((n,i)=><span key={n.label}><i style={{background:n.color}}/>{n.label} <b>{pct(odds[i])}</b></span>)}</div>
      </div>
    </div><footer className="film-footer"><p>Temperature changes the odds of the next token. Turn it up and “Copper” gets a larger share.</p></footer>
  </div></section>;
}

const candidates = TEMP_EXAMPLES[0].tokens;
const tickets = candidates.flatMap(token=>Array<string>(token.base*2).fill(token.label));
const ticketColors = ['#74d6b7','#ffbe81','#db9aca','#ada2ed','#83bde9'];

function ParisDraw() {
  const [draw,setDraw] = useState<{ticket:number; run:number} | null>(null);
  const sample = () => setDraw(previous=>({ticket:Math.floor(Math.random()*tickets.length),run:(previous?.run??0)+1}));
  useEffect(()=>{sample()},[]);
  const winner = draw ? tickets[draw.ticket] : '';
  return <section className="lesson-film temperature-film"><div className="film-inner">
    <header className="film-heading"><small>Sampling at T = 1</small><h2>Which token gets picked?</h2></header>
    <div className="draw-stage"><div className="token-box">
      <small>200 tickets · illustrative probabilities</small>
      <div className="ticket-field" aria-hidden="true">{tickets.map((word,i)=><i data-picked={draw?.ticket===i} key={i} style={{background:ticketColors[candidates.findIndex(t=>t.label===word)],'--wait':(i%20)*15+'ms'} as CSSProperties}/>)}</div>
      <div className="odds-key ticket-key">{candidates.map((t,i)=><span key={t.label}><i style={{background:ticketColors[i]}}/>{t.label} <b>{t.base}%</b></span>)}</div>
    </div><div className="draw-result"><img src="/temperature/paris.webp" alt="Paris seen from the Seine"/><div><small>One sampled completion</small>
      <h3 aria-live="polite">The capital of France is <em key={draw?.run}>{winner || '…'}</em></h3>
      {draw && <span className="ticket-number" key={'number'+draw.run}>Ticket {draw.ticket+1} of {tickets.length}</span>}</div></div></div>
    <footer className="film-footer"><p>Paris holds 184 of the 200 tickets. A random draw usually lands on Paris. Try it again.</p><button onClick={sample}>Draw a token ↗</button></footer>
  </div></section>;
}
export default function TemperatureOpening({step}:{step:number}) {
  if(step===0)return <Purpose/>;
  return step===1 ? <CafeDial/> : <ParisDraw/>;
}
