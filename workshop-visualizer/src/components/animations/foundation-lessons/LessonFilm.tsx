'use client';
import { useRef, type ReactNode } from 'react';
import Link from 'next/link';
import ConceptLayout from '@/components/layout/ConceptLayout';
import { useConceptStore, type ConceptStep } from '@/stores/conceptStore';
import '../film-scenes.css';
import './lessons.css';

export function scene(title: string, explanation: string): ConceptStep {
  return { animationTrigger: title, explanation };
}

type FilmProps = {
  id: string; title: string; description: string; steps: ConceptStep[];
  children: (step: number) => ReactNode;
};

export default function LessonFilm({ id, title, description, steps, children }: FilmProps) {
  const active = useConceptStore(state => state.currentStep);
  const step = Math.min(active, steps.length - 1);
  const experimentRef = useRef<HTMLDivElement>(null);

  function replayAnimation() {
    const experiment = experimentRef.current;
    if (!experiment) return;
    experiment.classList.add('reset-lesson-motion');
    // Flush the animation reset before starting the same sequence again.
    void experiment.offsetWidth;
    experiment.classList.remove('reset-lesson-motion');
  }
  const current = steps[step];
  return <ConceptLayout illustrated lessonId={id} title={title} description={description} steps={steps}
    animationPanel={<section className={'lesson-film applied-film topic-' + id}>
      <div className="film-inner" key={step}>
        <header className="film-heading"><small>{title}</small><h2>{current.animationTrigger}</h2></header>
        <div className="experiment" ref={experimentRef}>{children(step)}</div>
        <footer className="film-footer"><p>{current.explanation}</p><div className="film-actions">
          {step === steps.length - 1 && <Link href={'/part0/'+id+'?view=practice'}>{id==='rag'?'Try handbook search':'More examples'} ↗</Link>}
          <button onClick={replayAnimation}>↻ Replay</button>
        </div></footer>
      </div></section>} />;
}

export function Switches({label,items,value,choose}:{label:string;items:string[];value:number;choose:(n:number)=>void}) {
  return <div className="film-buttons" role="group" aria-label={label}>{items.map((item,i)=>
    <button key={item} aria-pressed={i===value} onClick={()=>choose(i)}>{item}</button>)}</div>;
}
export function ModelPath({label='Request'}:{label?:string}){
  return <div className="model-path"><i aria-hidden="true"/><small>{label}</small><img src="/logos/openai.svg" alt="Language model"/></div>;
}
