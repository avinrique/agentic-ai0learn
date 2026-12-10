'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import AgentJourney from './AgentJourney';
import WorkshopScene from './WorkshopScene';
import { useFullscreen } from '@/hooks/useFullscreen';
import { topics } from './scenes';
import TripRecap, { tripExamples } from './TripRecap';
import Checkpoint from './Check';
import Opening from './Opening';
import './stage.css';
import './cinema.css';

const lastPartOneTopic = topics.findIndex(topic => topic.id === 'next-token');
const allSlides = topics.flatMap((topic, index) => {
  const frames = topic.frames.flatMap((frame, step) =>
    Array.from({ length: frame.reveals ?? 1 }, (_, reveal) => ({ topic, index, step, reveal }))
  );
  if (topic.skipCheckpoint) return frames;
  const checkpoint = { topic, index, step: topic.frames.length, reveal: 0 };
  const recap = index === topics.length - 1
    ? tripExamples.map((_, reveal) => ({ topic, index, step: topic.frames.length + 1, reveal }))
    : [];
  return [...frames, checkpoint, ...recap];
});
const partOne = allSlides.filter(slide => slide.index <= lastPartOneTopic);
const additional = allSlides.filter(slide => slide.index > lastPartOneTopic);

export default function FoundationsDeck({ extra = false }: { extra?: boolean }){
  const slides = extra ? additional : partOne;
  const [position,setPosition]=useState(0);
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
    const initial=slides.findIndex(slide=>slide.topic.id===id || slide.topic.frames[slide.step]?.id===id);
    if(initial>=0)setPosition(initial);
    else if(!extra && additional.some(slide => slide.topic.id === id || slide.topic.frames[slide.step]?.id === id)){
      // Keep older bookmarks for individual lessons working after the split.
      location.replace('/foundations/additional' + location.search + location.hash);
      return;
    }
    const key=(event:KeyboardEvent)=>{
      if(event.altKey||event.ctrlKey||event.metaKey)return;
      if(event.key==='ArrowRight'||event.key==='ArrowLeft'){
        event.preventDefault();advance(event.key==='ArrowRight'?1:-1);
      } else if((event.key==='PageDown'||event.key==='PageUp')){
        event.preventDefault();advance(event.key==='PageDown'?1:-1);
      }
    };
    window.addEventListener('keydown',key);
    return ()=>window.removeEventListener('keydown',key);
  },[advance,extra,slides]);
  return <div className="foundation-stage" ref={containerRef}
    onTouchStart={e=>{touch.current=e.touches.length===1 && !(e.target as HTMLElement).closest('button,input,label') ? {x:e.touches[0].clientX,y:e.touches[0].clientY}:null;}}
    onTouchCancel={()=>{touch.current=null;}}
    onTouchEnd={e=>{const start=touch.current;touch.current=null;if(!start)return;
      const dx=e.changedTouches[0].clientX-start.x,dy=e.changedTouches[0].clientY-start.y;
      if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.4)advance(dx<0?1:-1);
    }}>
    <main className="opening-film" key={topic.id + step} aria-label={topic.name}>
      {step>topic.frames.length ? <TripRecap reveal={reveal}/> : step===topic.frames.length ? <Checkpoint id={topic.id}/> : frame.openingStep !== undefined ? <Opening reveal={reveal} story={story} chooseStory={setStory} frame={frame} step={frame.openingStep}/> : topic.id === 'agents' ? <AgentJourney frame={frame} step={step === 0 ? 0 : step-1} train={train} chooseTrain={setTrain}/> :
        <WorkshopScene example={temperatureExample} onExample={setTemperatureExample} topic={topic} frame={frame} step={step}/>}
    </main>
  </div>;
}
