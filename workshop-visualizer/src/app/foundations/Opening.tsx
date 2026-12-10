import { Picks, stories } from './Examples';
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
      <p>You write the first part. The model uses patterns it learned from text to suggest what could come next.</p></div>
    </article>;
    case 13:return <article className="beat foundation-primer primer-guide">
      <div className="primer-copy"><small>RAG · retrieval-augmented generation</small><h1>{frame.title}</h1>
        <blockquote>“Can I bring my folding bike?”</blockquote><p>The app finds the bike rule. The model uses it to answer.</p></div>
      <div className="primer-set"><img className="primer-book" src="/foundations/mini-handbook.webp" alt="Open railway handbook" /><img className="primer-bike" src="/foundations/mini-bicycle.webp" alt="A folded bicycle" />
        <div className="primer-note"><small>Handbook · §4</small><strong>Yes. Fold it and use the luggage area.</strong></div></div>
    </article>;
    case 14:return <article className="beat foundation-primer primer-agent">
      <div className="primer-copy"><small>AI agent</small><h1>{frame.title}</h1>
        <blockquote>“When does my train leave?”</blockquote><p>The agent chooses the timetable tool. The app runs it and the agent replies with the time it gets back.</p></div>
      <div className="primer-set"><div className="primer-board"><small>River Express · timetable</small><strong>14:20</strong></div>
        <div className="primer-track" aria-hidden="true"/><img className="primer-train" src="/foundations/mini-train.webp" alt="River Express arriving at the station" /></div>
    </article>;
    case 1:case 2:case 3:case 4:return <WordReveal reveal={reveal} step={step} frame={frame}/>;
    case 5:return <Training reveal={reveal} step={0}/>;
    case 6:return <LearningSequence reveal={0}/>;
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
