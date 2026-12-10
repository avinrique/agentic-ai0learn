'use client';
import { useState } from 'react';
import LessonFilm, { ModelPath, scene, Switches } from './LessonFilm';
import { personalityNames, personalityQuestions } from './personas';

const steps = [
  scene('Why does the pirate answer differently?', 'Ask two guides to explain gravity. The user asks exactly the same question. The app assigns each guide a different role.'),
  scene('Where does the role go?', 'The app puts the role in a system message and the question in a user message. Both reach the model before it writes a reply.'),
  scene('Give the same question a new voice.', 'Switch between physicist, pirate, and poet. Listen for what stays the same about gravity and what changes in the wording.'),
  scene('Does the voice carry to a new question?', 'In this stateless example the app sends the system instruction again on every request. Change the question or the guide and inspect both messages.'),
];
const names=personalityNames.map(p=>p.name);
const instructions=['Explain science as a physicist. Use precise language.','Explain science as a pirate speaking to the crew.','Explain science as a poet. Use imagery.'];
function Voices({step}:{step:number}){
  const [role,setRole]=useState(step===1?1:0);
  const [topic,setTopic]=useState(0);
  const sample=personalityQuestions[topic];
  return <><div className="customer-question"><small>User</small><strong>{sample.question}</strong></div>
    {step===0?<div className="ex-grid">{[0,1].map(i=><article className={i===0?'ex-paper':'claim-card'} key={i}><small>{names[i]}</small><blockquote>{sample.responses[i]}</blockquote></article>)}</div>:
    <>{step>=2&&<Switches label="Guide voice" items={names} value={role} choose={setRole}/>}
      {step===3&&<Switches label="Science question" items={personalityQuestions.map(q=>q.question)} value={topic} choose={setTopic}/>}
      <div className="ex-route" key={role+'-'+topic}><div className="ex-paper message-stack"><small>Request · messages[]</small>
        <div><code>system</code><p>{instructions[role]}</p></div><div><code>user</code><p>{sample.question}</p></div></div>
        <ModelPath/><div className="claim-card model-result"><small>{names[role]} · example reply</small><blockquote>{sample.responses[role]}</blockquote></div></div></>}</>;
}
export default function SystemFilm(){return <LessonFilm id="system-prompts" title="System Prompts" description="Give the same science question to three different guides." steps={steps}>{step=><Voices step={step}/>}</LessonFilm>;}
