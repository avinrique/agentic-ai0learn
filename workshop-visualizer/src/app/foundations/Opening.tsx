import { Picks, stories } from './Examples';
import IntroStory from './IntroStory';
import WordReveal from './WordReveal';
import { TokenLesson, ModelSizes } from './TokenLesson';
import LearningSequence from './LearningSequence';
import Training from './Training';
import './opening-story.css';
import type { Frame } from './scenes';
type Props = {reveal:number;step:number;frame:Frame;story:number;chooseStory:(n:number)=>void};
export default function Opening({step,frame,reveal,story,chooseStory}:Props) {
  const sentence=stories[story];
  switch(step){
    case 0:return <article className="beat poster"><div className="portrait"/><div className="poster-copy"><small>Agentic AI workshop</small>
      <h1 aria-label="What is an LLM?"><span>What is an</span><strong>LLM<span>?</span></strong></h1></div></article>;
    case 12:return <article className="beat llm-example">
      <div className="autocomplete-phone" aria-label="Phone keyboard suggesting soon">
        <i className="phone-speaker" aria-hidden="true"/><small>Messages</small>
        <div className="phone-draft">I’m on the train.<br/>See you <b className="insert-suggestion">soon!</b></div>
        <div className="phone-keyboard"><div className="phone-suggestions"><span>there</span><strong>soon</strong><span>later</span></div>
          {['QWERTYUIOP','ASDFGHJKL','ZXCVBNM'].map(row=><div className="phone-keys" key={row} aria-hidden="true">{Array.from(row,key=><i key={key}>{key}</i>)}</div>)}
        </div>
      </div>
      <div><small>Large language model</small><h1>{frame.title}</h1>
      <blockquote>You type “See you …”<br/>Your phone suggests <b>“soon”.</b></blockquote>
      <p>An LLM takes that idea further. It learns patterns from huge amounts of text and predicts the next piece over and over to write a whole reply.</p></div>
    </article>;
    case 13:case 14:case 15:return <IntroStory kind={step === 13 ? 'rag' : step === 14 ? 'agent' : 'chat'} reveal={reveal}/>;
    case 1:case 2:case 3:case 4:return <WordReveal reveal={reveal} step={step} frame={frame}/>;
    case 5:return <Training reveal={reveal}/>;
    case 6:return <LearningSequence/>;
    case 7:return <TokenLesson reveal={reveal}/>;
    case 8:return <ModelSizes/>;
    case 9:case 10:return (
      <article className="beat prediction-phone">
        <div className="phone-photo" aria-hidden="true" />
        <div className="phone-story">
          <small>Predict the next token</small>
          {step === 9 && <Picks label="Sentence example" options={stories.map(s => s.genre)} choice={story} onPick={chooseStory} />}
          <div className="context-clue" key={sentence.clue}><small>Clue</small><strong>{sentence.clue}</strong></div>
          {step === 9 ? <h1 key={story}>{sentence.prompt} <em>____</em></h1> :
            <h1 className="growing-sentence">{sentence.prompt}{[sentence.token,...sentence.rest].map((token,i)=>
              <span key={i} style={{animationDelay:(.3+i*.65)+'s'}}>{/^[.,]$/.test(token)?'':' '}{token}</span>)}</h1>}
          {step === 9
            ? <p>Which would you pick next? <b>{sentence.token}</b> or <b>{sentence.other}</b>?</p>
            : <p>Each new token joins the sentence. The model uses the longer sentence to predict the next token.</p>}
        </div>
      </article>
    );
    default:return <article className="beat reality station-update"><small>River Express · Example timetable</small><h1>When does my train actually leave?</h1>
      <div className="two-times"><div className="printed-ticket"><small>My printed ticket</small><strong>14:00</strong><span>Scheduled departure</span><i className="barcode" aria-hidden="true"/></div><b aria-hidden="true">→</b><div className="updated-board"><small>Today’s departure board</small><strong>14:20</strong><span>20 minutes late</span></div></div>
      <p>The ticket still says 14:00. The station has posted a delay. How could an assistant find the new time?</p></article>;
  }
}
