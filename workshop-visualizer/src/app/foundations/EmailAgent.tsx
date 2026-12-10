import './email-agent.css';

const prompt = 'Write Maya a thank-you email for the desk drawing and send it to her.';
const headings = [
  'Can ChatGPT send my email?',
  'What would let it send the draft?',
  'Connect the email tool.',
  'Ask again. This time it sends.',
  'What did we give the LLM?',
];

function Capabilities({ sent = false }: { sent?: boolean }) {
  return <div className="email-actions">
    <span><b aria-label="Done">✓</b> Write email</span>
    <span className={sent ? 'email-confirmed' : 'email-blocked'}>
      <b aria-label={sent ? 'Done' : 'Unavailable'}>{sent ? '✓' : '✕'}</b> {sent ? 'Send email' : <s>Send email</s>}
    </span>
  </div>;
}

function Comparison() {
  return <div className="email-comparison">
    <section><div className="email-recap-art"><img src="/logos/openai.svg" alt=""/></div><h2>LLM</h2><strong>Writes text</strong><p>Drafts Maya’s email.</p></section>
    <section><div className="email-recap-art"><img src="/logos/openai.svg" alt=""/><i>+</i><span className="email-pdf">PDF</span></div><h2>RAG</h2><strong>Looks up facts</strong><p>Finds the order process in the company guide and uses it to answer.</p></section>
    <section><div className="email-recap-art"><img src="/logos/openai.svg" alt=""/><i>+</i><span className="email-glyph" aria-hidden="true"/></div><h2>Agent</h2><strong>Uses tools to act</strong><p>Chooses the email tool and uses it to send Maya the draft.</p></section>
  </div>;
}

export default function EmailAgent({ reveal }: { reveal: number }) {
  const sending = reveal === 3;
  return <article className="beat intro-scene intro-agent email-demo">
    <header><small>{reveal === 4 ? 'LLM · RAG · Agent' : 'Example chat · Simulated email'}</small><h1>{headings[reveal]}</h1></header>
    {reveal === 4 ? <Comparison/> : <>
      {(reveal === 0 || sending) && <div className="company-question"><small>You</small><strong>{prompt}</strong></div>}
      {reveal === 0 ? <section className="email-draft">
        <div className="email-draft-from"><img src="/logos/openai.svg" alt=""/>ChatGPT</div>
        <p>Hi Maya, thanks for the desk drawing. It looks great!</p>
        <Capabilities/>
      </section> : <div className="email-machine" data-phase={reveal} key={reveal}>
        <div className="email-device"><div className="email-tile"><img src="/logos/openai.svg" alt=""/></div><strong>LLM</strong><span>Writes the draft</span></div>
        <div className="email-wire" aria-hidden="true"><i className="email-socket"/><i className="email-plug"/>{sending && <i className="email-parcel email-glyph"/>}</div>
        <div className="email-device email-addon"><div className="email-tile"><span className="email-glyph" aria-hidden="true"/></div><strong>Email tool</strong><span>{reveal === 1 ? 'Sends mail' : reveal === 2 ? 'Connected' : 'Sends mail'}</span></div>
      </div>}
      {sending && <div className="email-receipt"><Capabilities sent/><p>Sent to Maya · Thank you for the desk drawing</p></div>}
      <p>{[
        'The LLM can write the message. In this chat it has no way to send it.',
        'To send an email, the model needs a tool that can use your mailbox.',
        'Now the model can ask the connected tool to send an email for you.',
        'The LLM writes the email and calls the tool. The tool sends it and confirms it was sent.',
      ][reveal]}</p>
    </>}
  </article>;
}
