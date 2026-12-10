'use client';
import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useFullscreen } from '@/hooks/useFullscreen';
import { topics } from './scenes';
import './stage.css';

const Film = dynamic(() => import('./Film'), {ssr: false});

const slides = topics.flatMap((topic, index) => topic.frames.map((frame, step) => ({ topic, index, frame, step })));
const logos = [['openai', 'OpenAI'], ['claude', 'Claude'], ['gemini', 'Gemini']];

export default function Foundations() {
  const [position, setPosition] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);
  const [take, setTake] = useState(0);
  const { containerRef, toggleFullscreen, isFullscreen } = useFullscreen();
  const { topic, index, frame, step } = slides[position];
  const last = position === slides.length - 1;
  function go(next: number) {
    setPlaying(false);
    setPaused(false);
    setPosition(Math.min(slides.length - 1, Math.max(0, next)));
  }
  useEffect(() => {
    const id = new URLSearchParams(location.search).get('lesson');
    const initial = slides.findIndex(slide => slide.topic.id === id);
    if (initial >= 0) setPosition(initial);
  }, []);
  useEffect(() => {
    if (!playing || last) return;
    const timer = window.setTimeout(() => {
      setPosition(position + 1);
      if (slides[position + 1].step === 0 || position + 2 === slides.length) setPlaying(false);
    }, 8000);
    return () => clearTimeout(timer);
  }, [playing, position, last]);
  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if (event.altKey || event.metaKey || event.ctrlKey || (event.target as HTMLElement).closest('select,input,textarea')) return;
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        go(position + (event.key === 'ArrowRight' ? 1 : -1));
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [position]);

  return <div className="foundation-stage" ref={containerRef}>
    <header className="stage-top"><Link href="/">← Workshop</Link>
      <select aria-label="Choose Foundations lesson" value={topic.id} onChange={e => go(slides.findIndex(s => s.topic.id === e.target.value))}>
        {topics.map((t, i) => <option key={t.id} value={t.id}>{i + 1}. {t.name}</option>)}
      </select>
      <button onClick={toggleFullscreen}>{isFullscreen ? 'Exit fullscreen' : 'Fullscreen'} ⛶</button>
    </header>
    <main className="stage-main">
      <section className="stage-story">
        <div className="stage-kicker"><span className="stage-dot"/> Foundations <b>/</b> Lesson {index + 1} of {topics.length}</div>
        <h1>{frame.title}</h1><p>{frame.caption}</p>
        {index === 0 && <div className="stage-brands" aria-label="Examples from the language model ecosystem">{logos.map(([id, name]) => <span key={id}><img alt="" src={'/logos/presenter/' + id + '.svg'}/>{name}</span>)}</div>}
      </section>
      <section className="stage-demo" aria-label="Animated example">
        <header><span>{frame.label}</span><span>{String(step + 1).padStart(2,'0')} / {String(topic.frames.length).padStart(2,'0')}</span></header>
        <Film key={take} id={topic.id} step={step} paused={paused} />
        <div key={position + '-' + take} className={'stage-example ' + (index === 0 && !frame.bars ? 'tokens' : '')}>
          {frame.items.map((item, i) => <div className="stage-item" key={item} style={{animationDelay: (i * .25) + 's'}}>
            {frame.bars ? <><div className="stage-value"><span>{item}</span><strong>{frame.bars[i]}%</strong></div><div className="stage-track"><i style={{width: frame.bars[i] + '%', animationDelay: i * .25 + 's'}}/></div></> : item}
          </div>)}
        </div>
        <div className="stage-segments" aria-hidden="true">{topic.frames.map((_, i) => <i key={i} className={i <= step ? 'lit' : ''}/>)}</div>
      </section>
    </main>
    <footer className="stage-controls"><div>
      <button onClick={() => {setTake(t => t + 1); setPlaying(false); setPaused(false);}}>↻ Replay step</button>
      <button onClick={() => {setPaused(!paused); setPlaying(false);}}>{paused ? 'Resume motion' : 'Pause motion'}</button>
      <button disabled={last} aria-pressed={playing} onClick={() => {setPlaying(!playing); setPaused(false);}}>{playing ? 'Pause' : 'Auto-play'}</button>
    </div><div><button disabled={!position} onClick={() => go(position - 1)}>← Back</button>
      <button className="stage-next" onClick={() => go(last ? 0 : position + 1)}>{last ? 'Restart workshop' : step + 1 === topic.frames.length ? 'Next lesson' : 'Next step'} →</button>
    </div></footer>
  </div>;
}
