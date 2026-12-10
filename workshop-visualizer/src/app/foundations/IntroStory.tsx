import './intro-story.css';

type Props = { kind: 'chat' | 'rag' | 'agent'; reveal: number };

const guideRule = 'Folded bicycles may travel in the luggage area.';

function ObjectImage({ name, alt = '' }: { name: string; alt?: string }) {
  return <img className="intro-object" src={'/foundations/mini-' + name + '.webp'} alt={alt} />;
}

function ChatExample({ reveal }: { reveal: number }) {
  return <article className="beat intro-scene intro-chat">
    <header><small>Large language model · Example conversation</small><h1>Ask ChatGPT for help.</h1></header>
    <div className="intro-chat-set">
      <div className="intro-character"><ObjectImage name="traveler" alt="A traveler holding her ticket" /></div>
      <div className="intro-messages">
        <div className="intro-message"><small>Your prompt</small><strong>How can I politely ask for a window seat?</strong></div>
        {reveal > 0 && <div className="intro-message intro-answer"><small><img src="/logos/openai.svg" alt="" />ChatGPT</small><strong>“Could I have a window seat, please?”</strong></div>}
      </div>
    </div>
    <p>{reveal === 0 ? 'A prompt is the question or instruction you type.' : 'ChatGPT uses a language model to write the reply. Where did the model get examples of how people write?'}</p>
  </article>;
}

function GuideExample({ reveal }: { reveal: number }) {
  const heading = ['What is RAG?', 'Find the rule about bicycles.', 'Give the rule to the language model.'][reveal];
  return <article className="beat intro-scene intro-guide">
    <header><small>RAG · Retrieval-augmented generation</small><h1>{heading}</h1></header>
    <div className="intro-route" aria-label="From the passenger’s question to a sourced answer">
      <div className="intro-stop"><ObjectImage name="bicycle" /><small>Passenger asks</small><strong>Can I bring my folding bike?</strong></div>
      <div className="intro-connector" aria-hidden="true" />
      <div className="intro-stop"><ObjectImage name="handbook" /><small>Passenger guide.pdf</small>
        {reveal === 0 ? <strong>Look in the railway guide</strong> : <div className="intro-excerpt"><small>Section 4</small><q>{guideRule}</q></div>}
      </div>
      {reveal === 2 && <><div className="intro-connector intro-send" aria-hidden="true" /><div className="intro-stop intro-delivered"><ObjectImage name="network" /><small>LLM receives question + §4</small><strong>Yes. Fold it and put it in the luggage area.</strong></div></>}
    </div>
    <p>{['RAG lets a language model answer a question using information an app finds in a document.', 'The app searches the PDF and retrieves this passage. Now it has the rule the passenger needs.', 'The language model uses the retrieved passage to write the answer. You can check it in section 4.'][reveal]}</p>
  </article>;
}

function AgentExample({ reveal }: { reveal: number }) {
  const heading = ['What is an AI agent?', 'Which tool can check a departure?', 'The agent reads the result and replies.'][reveal];
  return <article className="beat intro-scene intro-agent">
    <header><small>AI agent · Example station assistant</small><h1>{heading}</h1></header>
    <div className="intro-route">
      <div className="intro-stop"><ObjectImage name="traveler" /><small>Earlier, you said</small><strong>“I’m taking the River Express.”</strong></div>
      <div className="intro-connector" aria-hidden="true" />
      <div className="intro-stop"><ObjectImage name="conductor" /><small>{reveal === 0 ? 'Now you ask' : 'Agent chooses a tool'}</small><strong>{reveal === 0 ? '“When does it leave?”' : 'Check the timetable for River Express.'}</strong></div>
      {reveal === 2 && <><div className="intro-connector intro-send" aria-hidden="true" /><div className="intro-stop intro-delivered">
        <ObjectImage name="train" /><small>Timetable result</small><strong className="intro-clock">14:20</strong>
      </div></>}
    </div>
    <p>{['An AI agent uses a model to choose its next action. It keeps track of details and can use tools to get a job done.', 'The earlier message tells it which train you mean. The app runs the timetable lookup the model chose.', '“Your River Express leaves at 14:20.” The train name came from the conversation. The departure time came from the timetable.'][reveal]}</p>
  </article>;
}

export default function IntroStory({ kind, reveal }: Props) {
  if (kind === 'chat') return <ChatExample reveal={reveal} />;
  if (kind === 'rag') return <GuideExample reveal={reveal} />;
  return <AgentExample reveal={reveal} />;
}
