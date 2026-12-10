import Weights from './Weights';

const tokens=['She','poured','a','cup','of'];
const vectors=['0.2, −0.4','0.8, 0.1','−0.3, 0.5','0.6, 0.2','−0.1, 0.7'];
const sources = [
  ['dictionary','Book','She poured a cup of tea.'],
  ['laptop','Code','print("Hello")'],
  ['web','Web page','Rain is expected today.']
];
export default function Training({step,reveal}:{step:number;reveal:number}){
  if(step===0) return <article className="beat factory source-reveal">
    <h1>Where does training text come from?</h1>
    {reveal>0 && <div className="source-gallery">{sources.slice(0,reveal).map(([asset,name,sample])=>
      <figure key={name}><img alt="" src={'/foundations/'+asset+'.webp'}/><figcaption><strong>{name}</strong><q>{sample}</q></figcaption></figure>
    )}</div>}
    {reveal===4 && <p className="source-bridge">After choosing and cleaning the text, how does anyone teach a model with it?</p>}
  </article>;
  return <article className="beat factory"><small>Training a language model</small>
    <h1>{['Where does training text come from?','The grinder cuts text into tokens.','Each token gets a list of numbers.'][step]}</h1>
    <div className="training-source"><small>Line from a book</small> She poured a cup of <b>tea</b>.</div>
    {step===1 && <div className="mill-line"><div className="mill"><div className="paper-feed"><span>She poured a cup of</span></div><div className="hopper"/><div className="steel"><i>⚙</i><b>Tokenizer</b></div><div className="chute"/></div><div className="token-bin"><small>Pieces fed to the model</small><div>{tokens.map((w,i)=><b style={{animationDelay:(.6+i*.24)+'s'}} key={w}>{w}</b>)}</div></div></div>}
    {step===2 && <div className="embed-scene"><div className="vector-table"><small>Token → ID → embedding</small>{tokens.map((w,i)=><div style={{animationDelay:i*.22+'s'}} key={w}><b>{w}</b><span>→ {[11,27,4,38,6][i]} →</span><code>[{vectors[i]}]</code></div>)}</div><div className="embed-arrow">→</div><div className="embed-model"><Weights paused={false}/><strong>Language model</strong></div></div>}
    <p>{[
      'Follow the book sentence. We will give the model the first five words and keep “tea” as the answer to check.',
      'A tokenizer splits a line into pieces. Here each piece is a word. In other lines a piece can be part of a word or punctuation.',
      'The model looks up a learned list of numbers for each token. That list is its embedding. IDs and vectors here are illustrative.',
    ][step]}</p>
  </article>;
}
