export const stories = [
  { genre: 'Fairy tale', clue: 'The story begins with a familiar phrase.', prompt: 'Once upon a', token: 'time', rest: [',', 'there', 'lived', 'a', 'fox', '.'], other: 'clock' },
  { genre: 'Rainstorm', clue: 'The rain was soaking my shirt.', prompt: 'I opened my', token: 'umbrella', rest: ['and', 'kept', 'walking', '.'], other: 'laptop' },
  { genre: 'Email', clue: 'I needed to send an email.', prompt: 'I opened my', token: 'laptop', rest: ['and', 'started', 'typing', '.'], other: 'umbrella' },
  { genre: 'Recipe', clue: 'The soup tasted bland.', prompt: 'I added a pinch of', token: 'salt', rest: ['and', 'stirred', 'again', '.'], other: 'pepper' }
];
export const timetable = [
  { name: 'River Express', time: '14:20' },
  { name: 'Coast Local', time: '16:45' }
];

export function Picks({options,choice,onPick,label}:{options:string[];choice:number;onPick:(i:number)=>void;label:string}){
  return <div className="example-picks" role="group" aria-label={label}>{options.map((value,i)=>
    <button key={value} aria-pressed={choice===i} onClick={()=>onPick(i)}>{value}</button>)}</div>;
}
