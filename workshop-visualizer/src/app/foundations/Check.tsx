import { useState } from 'react';
type Check = {question:string; clue:string; choices:[string,string]; answer:number; why:string};
export const checks:Record<string,Check>={
 'what-is-llm':{question:'What makes this a training example?',clue:'The book says “cup of tea”. The model first predicts “coffee”.',choices:['It gets to compare its guess with “tea”.','It gets to print “coffee” on screen.'],answer:0,why:'The actual next token supplies feedback. Training uses that feedback to adjust weights.'},
 agents:{question:'Who actually looks up the train?',clue:'The model has requested lookup_departure("River Express").',choices:['The model already knows today’s time.','The app runs the timetable tool.'],answer:1,why:'The request names the action. The app executes it and returns a record the model can read.'},
 temperature:{question:'What did the slider change?',clue:'The sentence and the three possible endings stayed the same.',choices:['The chance of drawing each ending.','Whether each ending is factually true.'],answer:0,why:'Temperature reshapes the distribution used for sampling. A rare word can still be a perfectly good ending.'},
 'context-memory':{question:'Can the guide identify “it” now?',clue:'The app sends only “When does it leave?” in a fresh conversation.',choices:['Yes, it always remembers the old chat.','It needs the train name or the earlier message.'],answer:1,why:'The model can use the context supplied for this turn. A name left outside that context gives it no clue.'},
 'system-prompts':{question:'Where did “14:20” come from?',clue:'Ticket: 2:20 PM. App instruction: use a 24-hour clock.',choices:['The instruction looked up a new train.','The ticket supplied the time and the instruction set the format.'],answer:1,why:'The same afternoon time can be written two ways. The app’s instruction guides how the reply is expressed.'},
 'prompt-writing':{question:'Which request can you check against the ticket?',clue:'River Express · departure 14:20 · platform 3.',choices:['Return the departure and platform in one line.','Tell me something useful.'],answer:0,why:'The first request names the fields and the format. You can compare both values directly with the ticket.'},
 hallucination:{question:'What can we say about platform 7?',clue:'The assistant says “Platform 7”. The board says “Platform pending”.',choices:['Platform 7 is confirmed.','The available record does not confirm a platform.'],answer:1,why:'The claim is unsupported. The board also does not tell us which platform will eventually be assigned.'},
 rag:{question:'Which source should travel with the answer?',clue:'A passenger asks about a folding bicycle. Section 4 covers bikes. Section 8 covers lost luggage.',choices:['Section 4, with the actual bicycle rule.','Section 8, because it has a larger number.'],answer:0,why:'Retrieval finds relevant text. Generation uses that passage to answer, and the citation lets the passenger check it.'}
};
export default function Checkpoint({id}:{id:string}){
 const item=checks[id];const [pick,setPick]=useState<number|null>(null);
 return <article className="beat checkpoint"><small>Try it yourself</small><h1>{item.question}</h1><div className="check-clue">{item.clue}</div>
 <div className="check-choices">{item.choices.map((choice,i)=><button aria-pressed={pick===i} key={choice} onClick={()=>setPick(i)}>{choice}</button>)}</div>
 {pick!==null && <p key={pick} role="status"><b>{pick===item.answer?'Yes. ':'Look again. '}</b>{item.why}</p>}</article>;
}
