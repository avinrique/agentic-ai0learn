import { useState } from 'react';

export const stories = [
  { genre: 'Rainstorm', clue: 'The rain was soaking my shirt.', prompt: 'I opened my', token: 'umbrella', rest: ['and', 'kept', 'walking.'], other: 'laptop' },
  { genre: 'Email', clue: 'I needed to send an email.', prompt: 'I opened my', token: 'laptop', rest: ['and', 'started', 'typing.'], other: 'umbrella' },
  { genre: 'Recipe', clue: 'The soup tasted bland.', prompt: 'I added a pinch of', token: 'salt', rest: ['and', 'stirred', 'again.'], other: 'pepper' }
];
export const timetable = [
  { name: 'River Express', time: '14:20' },
  { name: 'Coast Local', time: '16:45' }
];

export function Picks({options,choice,onPick,label}:{options:string[];choice:number;onPick:(i:number)=>void;label:string}){
  return <div className="example-picks" role="group" aria-label={label}>{options.map((value,i)=>
    <button key={value} aria-pressed={choice===i} onClick={()=>onPick(i)}>{value}</button>)}</div>;
}

type Case = {choice:string; input:string; source:string; output:string};
const demonstrations:Record<string,{inputLabel:string; evidenceLabel:string; outputLabel:string; cases:Case[]}> = {
  'context-memory':{
    inputLabel:'Latest message', evidenceLabel:'Earlier message included',outputLabel:'What the assistant can resolve',
    cases:[
      {choice:'Omit history',input:'When does it leave?',source:'No earlier messages',output:'Which train do you mean?'},
      {choice:'Include history',input:'When does it leave?',source:'“I booked the River Express.”',output:'“It” refers to the River Express.'}
    ]
  },
  'system-prompts':{
    inputLabel:'Same user message', evidenceLabel:'System instruction', outputLabel:'Example reply',
    cases:[
      {choice:'24-hour time',input:'My ticket says 2:20 PM. What time is that?',source:'Use 24-hour time.',output:'Your train leaves at 14:20.'},
      {choice:'12-hour time',input:'My ticket says 2:20 PM. What time is that?',source:'Use 12-hour time.',output:'Your train leaves at 2:20 PM.'}
    ]
  },
  'prompt-writing':{
    inputLabel:'Same ticket',evidenceLabel:'Passenger prompt',outputLabel:'Example reply',
    cases:[
      {choice:'Vague request',input:'River Express · 14:20 · Platform 3',source:'Help me with my train.',output:'What would you like to know about your trip?'},
      {choice:'Specific request',input:'River Express · 14:20 · Platform 3',source:'Extract the time and platform in one line.',output:'14:20 · Platform 3'}
    ]
  },
  hallucination:{
    inputLabel:'Claim to check',evidenceLabel:'Station board',outputLabel:'Evidence check',
    cases:[
      {choice:'Check platform',input:'“The train leaves from platform 7.”',source:'14:20 · Platform pending',output:'Unsupported. The board has no platform assignment.'},
      {choice:'Check time',input:'“The train leaves at 14:20.”',source:'14:20 · Platform pending',output:'Supported. The departure time matches the board.'}
    ]
  },
  rag:{
    inputLabel:'Question',evidenceLabel:'Retrieved guide passage',outputLabel:'Answer with source',
    cases:[
      {choice:'Folding bike',input:'Can I take a folding bike?',source:'§4 · Folded bicycles may travel in the luggage area.',output:'Yes. Fold it and use the luggage area. [§4]'},
      {choice:'Lost bag',input:'Where do I report a missing bag?',source:'§8 · Report lost luggage at the station service desk.',output:'Go to the station service desk. [§8]'},
      {choice:'Library book',input:'How long can I renew my book?',source:'Library guide §2 · A renewal adds seven days.',output:'You can renew it for seven days. [§2]'}
    ]
  }
};
export default function WorkedExample({id}:{id:string}){
  const demo=demonstrations[id];
  const [choice,setChoice]=useState(0);
  const {input,source,output}=demo.cases[choice];
  return <section className="worked-example" aria-label="Interactive worked example">
    <Picks options={demo.cases.map(c=>c.choice)} choice={choice} onPick={setChoice} label="Choose an example"/>
    <div className="example-trace" key={choice} aria-live="polite">
      <div className="trace-input"><small>{demo.inputLabel}</small><p>{input}</p></div>
      <div className="trace-source"><small>{demo.evidenceLabel}</small><p>{source}</p></div>
      <div className="trace-result"><small>{demo.outputLabel}</small><p>{output}</p></div>
    </div>
  </section>;
}
