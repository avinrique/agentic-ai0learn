'use client';
import { useState } from 'react';
import LessonFilm, { scene, Switches } from './LessonFilm';

const steps=[
  scene('What does Mia want to make?', '“Help with my poster” leaves the model guessing. A useful prompt starts with the job you want done.'),
  scene('Give it the observation.', 'Mia supplies her own notes. The model can now write about her experiment and use the measurements she actually recorded.'),
  scene('Choose the shape of the answer.', 'Keep the notes and task fixed. A requested format gives the model a concrete target and gives you something to check.'),
  scene('Build Mia’s prompt.', 'Try removing one ingredient. Check whether the example reply still fits the poster and whether every observation comes from Mia’s notes.'),
];
const notes='I grew six bean plants by a window for two weeks. All six bent toward the light.';
function Plants(){return <div className="plant-window" role="img" aria-label="Six bean plants leaning toward the window"><div className="sun-pane"/><div className="seedlings">{Array.from({length:6},(_,i)=><i key={i} style={{animationDelay:i*.1+'s'}}><b/></i>)}</div></div>;}
function Poster({step}:{step:number}){
  const [context,setContext]=useState(true),[format,setFormat]=useState(0),[task,setTask]=useState(true);
  const fullTask=step>0&&task;
  const hasNotes=step>0&&context;
  const structured=step>=2&&format===1;
  const reply=!fullTask?'Do you want a title, an explanation, or a layout?':!hasNotes?'What did you grow, for how long, and what did you observe?':'I grew six bean plants by a window for two weeks. All six leaned toward the light.';
  return <>{step>=2&&<div className="experiment-tools">{step===3&&<><button aria-pressed={task} onClick={()=>setTask(!task)}>Task {task?'✓':'+'}</button>
    <button aria-pressed={context} onClick={()=>setContext(!context)}>Field notes {context?'✓':'+'}</button></>}
    <Switches label="Poster format" items={['One paragraph','Two labeled lines']} value={format} choose={setFormat}/></div>}
    <div className="ex-grid poster-scene"><div className="ex-paper"><small>Mia’s prompt</small><p>{fullTask?'Write a results section for my school science poster.':'Help with my poster.'}</p>
      {hasNotes&&<div className="field-note"><small>Field notes</small><q>{notes}</q></div>}{step>=2&&<p className="format-slip">{structured?'Use two lines labeled Method and Result.':'Use one short paragraph.'}</p>}</div>
      <div className="poster-board" key={[fullTask,hasNotes,format].join('-')}><Plants/><small>Example reply</small>
        {structured&&hasNotes&&fullTask?<dl><dt>Method</dt><dd>Six bean plants grew by a window for two weeks.</dd><dt>Result</dt><dd>All six leaned toward the light.</dd></dl>:<blockquote>{reply}</blockquote>}</div></div></>;
}
export default function PromptFilm(){return <LessonFilm id="prompt-writing" title="Good Prompts" description="Build and test a prompt for a science-fair poster." steps={steps}>{step=><Poster step={step}/>}</LessonFilm>;}
