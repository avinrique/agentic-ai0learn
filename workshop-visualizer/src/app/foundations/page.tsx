'use client';
import { useEffect, useState } from 'react';
import WorkshopScene from './WorkshopScene';
import Link from 'next/link';
import { useFullscreen } from '@/hooks/useFullscreen';
import { topics } from './scenes';
import Opening from './Opening';
import './stage.css';
import './cinema.css';

const slides = topics.flatMap((topic, index) => topic.frames.map((frame, step) => ({ topic, index, frame, step })));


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
      const space = event.code === 'Space' && !(event.target as HTMLElement).closest('button,a');
      if (space || event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        go(position + (event.key === 'ArrowLeft' ? -1 : 1));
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
    <main className={'opening-film' + (paused ? ' motion-paused' : '')} key={position + '-' + take}>
      {index < 2 ? <Opening paused={paused} frame={frame} step={step} agent={index === 1}/> :
        <WorkshopScene topic={topic} frame={frame} step={step}/>}
    </main>
    <footer className="stage-controls"><div className="cue-progress" aria-label={'Step '+(step+1)+' of '+topic.frames.length}>{topic.frames.map((_,i)=><i key={i} className={i<=step?'on':''}/>)}</div><div>
      <button onClick={() => {setTake(t => t + 1); setPlaying(false); setPaused(false);}}>↻ Replay step</button>
      <button onClick={() => {setPaused(!paused); setPlaying(false);}}>{paused ? 'Resume motion' : 'Pause motion'}</button>
      <button disabled={last} aria-pressed={playing} onClick={() => {setPlaying(!playing); setPaused(false);}}>{playing ? 'Pause' : 'Auto-play'}</button>
    </div><div><button disabled={!position} onClick={() => go(position - 1)}>← Back</button>
      <button className="stage-next" onClick={() => go(last ? 0 : position + 1)}>{last ? 'Restart workshop' : step + 1 === topic.frames.length ? 'Next lesson' : index === 0 && step === 3 ? 'Reveal prediction' : 'Next step'} →</button>
    </div></footer>
  </div>;
}
