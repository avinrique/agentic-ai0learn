'use client';

import { useState, type ReactNode } from 'react';
import { Picks } from './Examples';
import type { Frame, Topic } from './scenes';
import StationEncounter from './StationEncounter';
import './conversation-lessons.css';

function Message({ speaker, children }: { speaker: 'Passenger' | 'Station guide'; children: ReactNode }) {
  return <div className={`cl-message ${speaker === 'Station guide' ? 'cl-guide' : 'cl-passenger'}`}>
    <span className="cl-label">{speaker}</span>
    <strong>{children}</strong>
  </div>;
}

function Context({ step }: { step: number }) {
  const [history, setHistory] = useState(0);
  const highlight = step === 1 || (step === 2 && history === 1);
  const interactive = step === 2;
  return <><StationEncounter scene="conversation" step={step} choice={history}/><div className="cl-demo cl-context-demo">
    {interactive && <Picks label="Conversation history" options={['Omit history', 'Include history']} choice={history} onPick={setHistory}/>}
    <div className="cl-thread" aria-label={interactive ? 'Messages sent for this reply' : 'Conversation at the station'}>
      {(!interactive || history === 1) ? <Message speaker="Passenger">I booked the <span className={highlight ? 'cl-reference' : ''}>River Express</span>.</Message>
        : <div className="cl-missing">No earlier messages</div>}
      {!interactive && <Message speaker="Station guide">What would you like to know?</Message>}
      <Message speaker="Passenger">When does <span className={highlight ? 'cl-reference cl-pronoun' : ''}>it</span> leave?</Message>
      {highlight && <svg className="cl-connector" aria-hidden="true" viewBox="0 0 30 100" preserveAspectRatio="none">
        <path d="M28,99 H12 Q3,99 3,94 V7 Q3,1 12,1 H27" pathLength="1"/>
      </svg>}
    </div>
    {interactive && <div aria-live="polite" className="cl-resolution"><span className="cl-label">Example guide reply</span>
      <strong key={history}>{history === 1 ? 'You mean the River Express.' : 'Which train do you mean?'}</strong>
    </div>}
  </div></>;
}

function SavedMemory() {
  const [include, setInclude] = useState(0);
  return <div className="cl-demo cl-memory-demo">
    <div className="cl-saved-detail"><span className="cl-label">Saved from yesterday</span><strong>“I prefer a window seat.”</strong></div>
    <Picks label="What goes into the new chat" options={['Question only', 'Use saved detail']} choice={include} onPick={setInclude}/>
    <div className="cl-thread">
      {include === 1 && <div className="cl-memory-insert">From memory · Prefers a window seat</div>}
      <Message speaker="Passenger">Aisle or window for my trip?</Message>
    </div>
    <div className="cl-resolution" aria-live="polite"><span className="cl-label">Example guide reply</span>
      <strong key={include}>{include ? 'Window, please. That’s the seat you prefer.' : 'Which seat do you prefer?'}</strong>
    </div>
  </div>;
}

function Ticket() {
  return <div className="cl-boarding-pass">
    <div><span className="cl-label">Passenger ticket</span><strong>River Express</strong></div>
    <div className="cl-stub"><span className="cl-label">Departure</span><time>2:20 PM</time></div>
  </div>;
}

function SystemClock({ step }: { step: number }) {
  const [format, setFormat] = useState(0);
  const twelveHour = format === 1;
  return <><StationEncounter scene="clock" step={step} choice={format}/><div className="cl-demo cl-system-demo">
    {step === 2 && <Picks label="Clock format" options={['24-hour time', '12-hour time']} choice={format} onPick={setFormat}/>}
    <div className="cl-station-rule"><span className="cl-label">App’s system instruction</span><strong>{step === 0 && 'You are a station guide. '}Use {twelveHour ? '12' : '24'}-hour time.</strong></div>
    {step === 0 && <div className="cl-station-board"><div><span className="cl-label">Departure format</span>
      <span className="cl-display" aria-label="Two digits for the hour and two digits for the minute">HH:MM</span></div></div>}
    {step > 0 && <Ticket/>}
    {step > 0 && <blockquote className="cl-ticket-question">“My ticket says 2:20 PM. What time is that?”</blockquote>}
    {step === 2 && <div className="cl-station-board" aria-live="polite">
      <div><span className="cl-label">Guide’s reply · departure</span>
        <time key={format}>{twelveHour ? <>2:20 <em>PM</em></> : '14:20'}</time></div>
    </div>}
  </div></>;
}

const ticketText = 'River Express leaves at 14:20 from platform 3.';
const [beforeTime, departure, betweenFields, platform, afterPlatform] =
  ticketText.split(/(\b\d{2}:\d{2}\b|\bplatform \d+\b)/i);

function TicketText({ extract }: { extract: boolean }) {
  return <div className={`cl-source ${extract ? 'cl-extract' : ''}`}>
    <span className="cl-label">Ticket text</span>
    <blockquote>{beforeTime}<mark className="cl-time-field">{departure}</mark>{betweenFields}<mark className="cl-platform-field">{platform}</mark>{afterPlatform}</blockquote>
  </div>;
}

function Prompt({ step }: { step: number }) {
  const [request, setRequest] = useState(1);
  const specific = step === 1 || (step === 2 && request === 1);
  return <><StationEncounter scene="ticket" step={step} choice={request}/><div className="cl-demo cl-prompt-demo">
    {step === 2 && <Picks label="Passenger request" options={['Vague request', 'Specific request']} choice={request} onPick={setRequest}/>}
    {step > 0 && <TicketText extract={specific}/>}
    <div className="cl-handwritten"><span className="cl-label">Passenger prompt</span><blockquote>
      {specific ? 'What time does my train leave, and from which platform? Answer in one line.' : 'Help me with my train.'}
    </blockquote></div>
    {step === 0 && <div className="cl-possibilities" aria-label="Possible passenger needs"><span>Departure?</span><span>Platform?</span><span>Refund?</span></div>}
    {step === 2 && <div aria-live="polite" className="cl-extraction"><span className="cl-label">Example reply</span>
      <div key={request} className="cl-answer">{specific ? <><mark className="cl-time-field">{departure}</mark><span> · </span><mark className="cl-platform-field">{platform.replace(/^p/, 'P')}</mark></> : 'What would you like to know about your trip?'}</div>
    </div>}
  </div></>;
}

const captions: Record<string, string[]> = {
  'context-memory': ['Read this exchange from top to bottom.', 'Follow “it” back to the train named in the first message.', 'Context is the text available for this reply. Try including the earlier message.'],
  'system-prompts': ['A system prompt gives the model instructions for this chat. Here the station app sets the clock format.', 'How would the guide write the time on this ticket?', 'Change the app’s instruction and watch the same departure appear in a different format.'],
  'prompt-writing': ['What detail does this passenger need?', 'Show the ticket, ask for the time and platform, and say how you want the answer.', 'Keep the ticket fixed. Change the request and check the reply against the source.'],
};

export default function ConversationLessons({ topic, step, frame }: { topic: Topic; step: number; frame: Frame }) {
  return <article className={`beat cl-lesson cl-${topic.id}`} data-conversation-step={step}>
    <div className="cl-copy"><span className="cl-label">Part {topic.part} · {topic.name}</span><h1>{frame.title}</h1><p>{captions[topic.id]?.[step] ?? frame.caption}</p></div>
    {topic.id === 'context-memory' && step === 3 ? <SavedMemory/> : topic.id === 'context-memory' ? <Context step={step}/> : topic.id === 'system-prompts' ? <SystemClock step={step}/> : <Prompt step={step}/>}
  </article>;
}
