import CompanyRetrieval from './CompanyRetrieval';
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
      <div className="intro-stop"><img className="intro-object" src="/logos/openai.svg" alt=""/><small>LLM · OpenAI</small><strong>Learns patterns in how people write</strong></div>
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
  const headings = ['Can it start the work?', 'LLM + task tool', 'The task is on the design board.'];
  return <article className="beat intro-scene intro-agent">
    <header><small>AI agent · Simulated task board</small><h1>{headings[reveal]}</h1></header>
    <div className="company-question"><small>Order manager</small><strong>“Start the first design task for desk order 104.”</strong></div>
    <div className="intro-route">
      <div className="intro-stop"><ObjectImage name="handbook"/><small>From the PDF</small><strong>Send the customer a drawing for approval.</strong></div>
      <div className="intro-connector" aria-hidden="true"/>
      <div className="intro-stop"><img className="intro-object" src="/logos/openai.svg" alt=""/><small>LLM · OpenAI</small><strong>{reveal === 0 ? 'The design team needs a task.' : 'Create a task to draw desk 104.'}</strong></div>
      {reveal > 0 && <><div className="intro-connector intro-send" aria-hidden="true"/><div className="intro-stop intro-delivered">
        <div className="board-ticket" aria-hidden="true"><span>{reveal === 1 ? '+ 104' : '✓ 104'}</span></div>
        <small>{reveal === 1 ? 'Task tool' : 'Tool result'}</small><strong>{reveal === 1 ? 'Add to design board' : 'Task created · Order 104'}</strong>
      </div></>}
    </div>
    <p key={reveal}>{['The PDF helped the LLM explain the process. Now the manager wants it to take the first step.', 'The LLM chooses the task tool. The app sends the order number and drawing instructions to the design board.', 'The board confirms that it saved the task. The agent can now tell the manager, “I added the drawing task for order 104.”'][reveal]}</p>
  </article>;
}

export default function IntroStory({ kind, reveal }: Props) {
  if (kind === 'chat') return <ChatExample reveal={reveal} />;
  if (kind === 'rag') return <CompanyRetrieval step={reveal} />;
  return <AgentExample reveal={reveal} />;
}
