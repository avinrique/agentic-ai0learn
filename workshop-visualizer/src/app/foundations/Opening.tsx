import { Picks, stories } from './Examples';
import IntroStory from './IntroStory';
import WordReveal from './WordReveal';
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
      <div className="llm-example-art"><img src="/foundations/mini-traveler.webp" alt="A passenger holding her ticket" /></div>
      <div><small>Large language model</small><h1>{frame.title}</h1>
      <blockquote>I’m on the train. See you <b>soon!</b></blockquote>
      <p>A large language model is a computer program trained on vast amounts of text. It writes by predicting the next piece of text, again and again.</p></div>
    </article>;
    case 13:case 14:case 15:return <IntroStory kind={step === 13 ? 'rag' : step === 14 ? 'agent' : 'chat'} reveal={reveal}/>;
    case 1:case 2:case 3:case 4:return <WordReveal reveal={reveal} step={step} frame={frame}/>;
    case 5:return <Training reveal={reveal} step={0}/>;
    case 6:return <LearningSequence reveal={reveal === 0 ? 0 : 2}/>;
    case 7:return <Training reveal={0} step={1}/>;
    case 8:return <LearningSequence reveal={reveal+1}/>;
    case 9:case 10:return (
      <article className="beat prediction-phone">
        <div className="phone-photo" aria-hidden="true" />
        <div className="phone-story">
          <small>Predict the next token</small>
          {step === 9 && <Picks label="Sentence example" options={stories.map(s => s.genre)} choice={story} onPick={chooseStory} />}
          <div className="context-clue" key={sentence.clue}><small>Clue</small><strong>{sentence.clue}</strong></div>
          <h1 key={story}>{sentence.prompt} <em>{step === 10 ? sentence.token : '____'}</em></h1>
          {step === 9
            ? <p>Which would you pick next? <b>{sentence.token}</b> or <b>{sentence.other}</b>?</p>
            : <><div className="generated-tail" aria-label="One possible continuation">{[sentence.token,...sentence.rest].map((word,i)=><span style={{animationDelay:(.35+i*.4)+'s'}} key={i}>{word}</span>)}</div>
              <p>A token is a piece of text. After adding one, the model predicts again using the longer sentence.</p></>}
        </div>
      </article>
    );
    default:return <article className="beat reality station-update"><small>River Express · Example timetable</small><h1>When does my train actually leave?</h1>
      <div className="two-times"><div className="printed-ticket"><small>My printed ticket</small><strong>14:00</strong><span>Scheduled departure</span><i className="barcode" aria-hidden="true"/></div><b aria-hidden="true">→</b><div className="updated-board"><small>Today’s departure board</small><strong>14:20</strong><span>20 minutes late</span></div></div>
      <p>The ticket still says 14:00. The station has posted a delay. How could an assistant find the new time?</p></article>;
  }
}
