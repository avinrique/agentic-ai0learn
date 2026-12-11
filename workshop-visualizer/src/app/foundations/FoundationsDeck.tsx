'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import AgentJourney from './AgentJourney';
import WorkshopScene from './WorkshopScene';
import { useFullscreen } from '@/hooks/useFullscreen';
import { topics } from './scenes';
import TripRecap, { tripExamples } from './TripRecap';
import Checkpoint from './Check';
import Opening from './Opening';
import './stage.css';
import './cinema.css';
import './llm-motion.css';

const TokenPlayground = dynamic(() => import('./TokenPlayground'), {
  loading: () => <article className="beat token-lesson"><h1>Token playground</h1><p role="status">Loading the tokenizer…</p></article>,
});

const allSlides = topics.flatMap((topic) => {
  const frames = topic.frames.flatMap((frame, step) =>
    Array.from({ length: frame.reveals ?? 1 }, (_, reveal) => ({ topic, step, reveal }))
  );
  if (topic.skipCheckpoint) return frames;
  const checkpoint = { topic, step: topic.frames.length, reveal: 0 };
  const recap = topic.id === 'rag'
    ? tripExamples.map((_, reveal) => ({ topic, step: topic.frames.length + 1, reveal }))
    : [];
  return [...frames, checkpoint, ...recap];
});
const decks = {
  opening: allSlides.filter(slide => slide.topic.part === 1),
  additional: allSlides.filter(slide => (slide.topic.part ?? 0) > 1),
  agents: allSlides.filter(slide => slide.topic.id === 'agents'),
};

export default function FoundationsDeck({ deck = 'opening' }: { deck?: keyof typeof decks }){
  const slides = decks[deck];
  const [replay,setReplay]=useState(0);
  const [position,setPosition]=useState(0);
  const [tokenText, setTokenText] = useState('I hear chirping.');
  const [story,setStory]=useState(0);
  const [temperatureExample,setTemperatureExample]=useState(0);
  const [train,setTrain]=useState(0);
  const touch=useRef<{x:number;y:number}|null>(null);
  const {containerRef}=useFullscreen();
  const {topic,step,reveal}=slides[position];
  const frame=topic.frames[step];
  const advance=useCallback((delta:number)=>setPosition(current=>Math.min(slides.length-1,Math.max(0,current+delta))),[slides]);
  useEffect(()=>{
    const id=new URLSearchParams(location.search).get('lesson');
    if (id && ['temperature','context-memory','system-prompts','prompt-writing','hallucination','rag'].includes(id)) {
      location.replace('/part0/' + id);
      return;
    }
    const initial=slides.findIndex(slide=>slide.topic.id===id || slide.topic.frames[slide.step]?.id===id);
    if(initial>=0)setPosition(initial);
    else if(id === 'agents' && deck !== 'agents'){
      location.replace('/foundations/agents' + location.search + location.hash);
      return;
    } else if(deck === 'opening' && decks.additional.some(slide => slide.topic.id === id || slide.topic.frames[slide.step]?.id === id)){
      // Keep older bookmarks for individual lessons working after the split.
      location.replace('/foundations/additional' + location.search + location.hash);
      return;
    }
    const key=(event:KeyboardEvent)=>{
      if(event.altKey||event.ctrlKey||event.metaKey || event.target instanceof HTMLTextAreaElement)return;
      if(event.key==='ArrowRight'||event.key==='ArrowLeft'){
        event.preventDefault();advance(event.key==='ArrowRight'?1:-1);
      } else if((event.key==='PageDown'||event.key==='PageUp')){
        event.preventDefault();advance(event.key==='PageDown'?1:-1);
      }
    };
    window.addEventListener('keydown',key);
    return ()=>window.removeEventListener('keydown',key);
  },[advance,deck,slides]);
  return <div className="foundation-stage" data-opening={deck === 'opening'} ref={containerRef}
    onTouchStart={e=>{touch.current=e.touches.length===1 && !(e.target as HTMLElement).closest('button,input,textarea,label,a') ? {x:e.touches[0].clientX,y:e.touches[0].clientY}:null;}}
    onTouchCancel={()=>{touch.current=null;}}
    onTouchEnd={e=>{const start=touch.current;touch.current=null;if(!start)return;
      const dx=e.changedTouches[0].clientX-start.x,dy=e.changedTouches[0].clientY-start.y;
      if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.4)advance(dx<0?1:-1);
    }}>
    <main className="opening-film" key={topic.id + step + ':' + replay} aria-label={topic.name}>
      {step>topic.frames.length ? <TripRecap reveal={reveal}/> : step===topic.frames.length ? <Checkpoint id={topic.id}/> : frame.id === 'token-playground' ?
        <TokenPlayground text={tokenText} onTextChange={setTokenText} onContinue={() => advance(1)}/> : frame.openingStep !== undefined ? <Opening reveal={reveal} story={story} chooseStory={setStory} frame={frame} step={frame.openingStep}/> : topic.id === 'agents' ? <AgentJourney frame={frame} step={step === 0 ? 0 : step-1} train={train} chooseTrain={setTrain}/> :
        <WorkshopScene example={temperatureExample} onExample={setTemperatureExample} topic={topic} frame={frame} step={step}/>}
    </main>
    {deck !== 'additional' && <nav className="llm-navigation" aria-label="Presentation controls">
      <a href={deck === 'agents' ? '/?topic=agents' : '/'}>Workshop</a>
      <div><button onClick={()=>advance(-1)} disabled={!position} aria-label="Previous reveal">←</button>
        <span aria-label="Presentation progress">{position+1} / {slides.length}</span>
        <button onClick={()=>setReplay(v=>v+1)} aria-label="Replay this scene">↻ Replay</button>
        {position < slides.length-1 ? <button onClick={()=>advance(1)} aria-label="Next reveal">Next →</button> : deck === 'agents' ? <a href="/part2/simple-agent">Simple Agent →</a> : <a href="/part0/temperature">Temperature →</a>}
      </div></nav>}
  </div>;
}
