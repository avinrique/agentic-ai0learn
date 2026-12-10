import './email-agent.css';

const headings = ['Can ChatGPT send my email?', 'It can write the email.', 'LLM + email tool', 'The email is in Sent.'];
const email = {
  subject: 'Thanks for the desk drawing',
  body: 'Hi Maya, thanks for sending the desk drawing. It looks great!',
};

export default function EmailAgent({ reveal }: { reveal: number }) {
  const connected = reveal >= 2;
  const sent = reveal === 3;
  return <article className="beat intro-scene intro-agent mail-demo">
    <header><small>{connected ? 'AI agent · Simulated email' : 'ChatGPT · No email tool connected'}</small><h1>{headings[reveal]}</h1></header>
    <div className="company-question"><small>You</small><strong>Write an email thanking Maya for the desk drawing and send it to her.</strong></div>
    <div className="mail-workspace">
      <div className="mail-route" data-connected={connected} data-sent={sent}>
        <div className="mail-station"><img src="/logos/openai.svg" alt=""/><strong>ChatGPT</strong></div>
        <div className="mail-track" aria-hidden="true">{reveal === 2 && <i className="mail-envelope"/>}</div>
        <div className="mail-station mail-destination"><div className="mail-folder" aria-hidden="true">{sent && <i className="mail-envelope"/>}</div>
          <strong>{sent ? 'Sent · 1 message' : connected ? 'Email tool' : 'Email disconnected'}</strong></div>
      </div>
      {reveal > 0 && <section className="mail-letter" key={sent ? 'sent' : 'draft'}>
        <small>{sent ? 'Sent to Maya' : 'Draft to Maya'}</small>
        <h2>{email.subject}</h2><p>{email.body}</p>
      </section>}
    </div>
    <p key={reveal}>{[
      'You’ve asked for two things. Which one can ChatGPT do in this chat?',
      'ChatGPT writes the draft and replies, “I can’t send it from this chat.” Maya hasn’t received an email.',
      'Same request. This time the LLM calls a connected email tool with Maya’s address and the draft. The tool sends the message.',
      'The email tool confirms it sent the message. The agent can now reply, “I sent your thank-you email to Maya.”',
    ][reveal]}</p>
  </article>;
}
