import Weights from './Weights';

const tokens=['She','poured','a','cup','of'];
const vectors=['0.2, −0.4','0.8, 0.1','−0.3, 0.5','0.6, 0.2','−0.1, 0.7'];
export default function Training({step}:{step:number}){
  return <article className="beat factory"><small>Training a language model</small>
    <h1>{['Where does training text come from?','The grinder cuts text into tokens.','Each token gets a list of numbers.','The next word teaches the model.'][step]}</h1>
    <div className="training-source"><small>Line from a book</small> She poured a cup of <b>tea</b>.</div>
    {step===0 && <div className="feedstock">{[['dictionary','Book','She poured a cup of tea.'],['laptop','Code','print("Hello")'],['web','Web page','Rain is expected today.']].map(([img,name,sample])=><figure key={img}><img src={'/foundations/'+img+'.webp'} alt=""/><figcaption>{name}<q>{sample}</q></figcaption></figure>)}</div>}
    {step===1 && <div className="mill-line"><div className="mill"><div className="paper-feed"><span>She poured a cup of</span></div><div className="hopper"/><div className="steel"><i>⚙</i><b>Tokenizer</b></div><div className="chute"/></div><div className="token-bin"><small>Pieces fed to the model</small><div>{tokens.map((w,i)=><b style={{animationDelay:(.6+i*.24)+'s'}} key={w}>{w}</b>)}</div></div></div>}
    {step===2 && <div className="embed-scene"><div className="vector-table"><small>Token → ID → embedding</small>{tokens.map((w,i)=><div style={{animationDelay:i*.22+'s'}} key={w}><b>{w}</b><span>→ {[11,27,4,38,6][i]} →</span><code>[{vectors[i]}]</code></div>)}</div><div className="embed-arrow">→</div><div className="embed-model"><Weights paused={false}/><strong>Language model</strong></div></div>}
    {step===3 && <div className="loss-story"><div><small>Model’s first guess</small><strong>coffee</strong></div><b>→</b><div><small>Next word in the book</small><strong>tea</strong></div><b>→</b><div><small>Training update</small><strong>tea ↑</strong><span>Higher chance next time</span></div></div>}
    <p>{[
      'Follow the book sentence. We will give the model the first five words and keep “tea” as the answer to check.',
      'A tokenizer splits a line into pieces. Here each piece is a word. In other lines a piece can be part of a word or punctuation.',
      'The model looks up a learned list of numbers for each token. That list is its embedding. IDs and vectors here are illustrative.',
      'The model gave “tea” too little probability. Training adjusts its weights to make the observed token more likely. This repeats across many examples.'
    ][step]}</p>
  </article>;
}
