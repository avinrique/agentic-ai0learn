import LunchRetrieval from './LunchRetrieval';
import './intro-story.css';

type Props = { kind: 'chat' | 'rag' | 'agent'; reveal: number };



function ObjectImage({ name, alt = '' }: { name: string; alt?: string }) {
  return <img className="intro-object" src={'/foundations/mini-' + name + '.webp'} alt={alt} />;
}

function ChatExample({ reveal }: { reveal: number }) {
  if (reveal === 2) return <article className="beat intro-scene intro-chat">
    <header><small>Before you typed the prompt</small><h1>How did it learn to reply?</h1></header>
    <div className="intro-route training-bridge">
      <div className="intro-stop"><ObjectImage name="storybook"/><small>Training data</small><strong>Huge amounts of text</strong></div>
      <div className="intro-connector intro-send" aria-hidden="true"/>
      <div className="intro-stop"><ObjectImage name="network"/><small>Language model</small><strong>Learns patterns in how people write</strong></div>
    </div>
    <p>During training, the model practiced predicting missing pieces of text. Later, it could use those patterns to write a polite request for a window seat.</p>
  </article>;
  return <article className="beat intro-scene intro-chat">
    <header><small>Large language model · Example conversation</small><h1>Ask ChatGPT for help.</h1></header>
    <div className="intro-chat-set">
      <div className="intro-character"><ObjectImage name="traveler" alt="A traveler holding her ticket" /></div>
      <div className="intro-messages">
        <div className="intro-message"><small>Your prompt</small><strong>How can I politely ask for a window seat?</strong></div>
        {reveal > 0 && <div className="intro-message intro-answer"><small><img src="/logos/openai.svg" alt="" />ChatGPT</small><strong>“Could I have a window seat, please?”</strong></div>}
      </div>
    </div>
    <p>{reveal === 0 ? 'A prompt is the question or instruction you type.' : 'That sentence is the language model’s reply. How did it learn what a polite request sounds like?'}</p>
  </article>;
}

function AgentExample({ reveal }: { reveal: number }) {
  const heading = ['What is an AI agent?', 'The model chooses a reminder tool.', 'The tool confirms the reminder.'][reveal];
  return <article className="beat intro-scene intro-agent">
    <header><small>AI agent · Simulated reminder</small><h1>{heading}</h1></header>
    <div className="lunch-question"><small>Your next request</small><strong>“Remind me 10 minutes before lunch today.”</strong></div>
    <div className="intro-route">
      <div className="intro-stop"><ObjectImage name="handbook"/><small>From the conversation</small><strong>Lunch is at 1:00 PM.</strong></div>
      <div className="intro-connector" aria-hidden="true"/>
      <div className="intro-stop"><ObjectImage name="network"/><small>Language model</small><strong>{reveal === 0 ? 'What action would help?' : 'Set a reminder for 12:50 PM.'}</strong></div>
      {reveal > 0 && <><div className="intro-connector intro-send" aria-hidden="true"/><div className="intro-stop intro-delivered">
        <div className="reminder-clock" aria-hidden="true"><span>12:50</span></div>
        <small>{reveal === 1 ? 'Tool call' : 'Tool result'}</small><strong>{reveal === 1 ? 'Create reminder · Lunch' : '✓ Reminder saved'}</strong>
      </div></>}
    </div>
    <p key={reveal}>{['The PDF helped the LLM answer. Now the user wants something done. An agent uses a model to choose the next action and a tool to carry it out.', 'The model uses the lunch time from the earlier answer and works out 12:50 PM. The app runs the reminder tool with that time.', 'The model reads the success result and replies, “Your lunch reminder is set for 12:50 PM today.”'][reveal]}</p>
  </article>;
}

export default function IntroStory({ kind, reveal }: Props) {
  if (kind === 'chat') return <ChatExample reveal={reveal} />;
  if (kind === 'rag') return <LunchRetrieval step={reveal} />;
  return <AgentExample reveal={reveal} />;
}
