'use client';
import { useState } from 'react';
import LessonFilm, { ModelPath, scene, Switches } from './LessonFilm';

const steps = [
  scene('Who chose the clock format?', 'Both guides read the same ticket. An app can give the model a standing instruction about how to answer.'),
  scene('Two messages, two jobs.', 'The app supplies the system message. The passenger supplies the user message. Both travel in the request.'),
  scene('Change only the system instruction.', 'The departure stays fixed. Change the instruction and watch the same fact appear in a different format.'),
  scene('What happens on the next turn?', 'In this stateless example the app includes its instruction again with each new request. A format rule can carry across different tickets.'),
];
const formats = ['24-hour clock','12-hour clock','JSON'];
const rules = ['Reply with the departure in 24-hour time.', 'Reply with the departure in 12-hour time.', 'Return a JSON object with a departure field in 24-hour time.'];
const tickets = [{train:'River Express', printed:'2:20 PM',time:'14:20'}, {train:'Coast Local',printed:'4:45 PM',time:'16:45'}];
function Station({step}:{step:number}){
  const [format,setFormat]=useState(0);
  const [train,setTrain]=useState(0);
  const ticket=tickets[train];
  const output=[ticket.time,ticket.printed,JSON.stringify({departure:ticket.time})][format];
  if(step===0)return <div className="ex-grid"><div className="prop-scene train-scene"><img src="/foundations/mini-conductor.webp" alt="Station guide"/><div className="rail-ticket"><small>{ticket.train}</small><strong>{ticket.printed}</strong></div></div>
    <div className="pair-boards">{[ticket.time,ticket.printed].map((x,i)=><div className="clock-board" key={x}><small>Guide {i===0?'A':'B'}</small><strong>{x}</strong></div>)}</div></div>;
  return <><div className="experiment-tools">{step===2&&<Switches label="System instruction" items={formats} value={format} choose={setFormat}/>}
    {step===3&&<Switches label="Passenger ticket" items={tickets.map(t=>t.train)} value={train} choose={setTrain}/>}</div>
    <div className="ex-route" key={format+'-'+train}><div className="ex-paper message-stack"><small>Request · messages[]</small>
      <div><code>system</code><p>{rules[format]}</p></div><div><code>user</code><p>My {ticket.train} ticket says {ticket.printed}. When do I leave?</p></div></div>
      <ModelPath/><div className="clock-board model-result"><small>Example assistant reply</small><strong className={format===2?'json-time':''}>{output}</strong></div>
    </div></>;
}
export default function SystemFilm(){return <LessonFilm id="system-prompts" title="System Prompts" description="Trace an app’s instructions from the request to the reply." steps={steps}>{step=><Station step={step}/>}</LessonFilm>;}
