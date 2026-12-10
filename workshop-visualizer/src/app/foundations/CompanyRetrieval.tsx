import { useState, type CSSProperties } from 'react';
import { Picks } from './Examples';
import { practiceHeadings } from './scenes';
import guide from './company-guide.json';
import './company-retrieval.css';

const examples = [
  { label: 'Order process', question: 'What happens after I order a desk from Cedar Works?', page: 0, line: 1, answer: 'They send you a drawing first. They build your desk once you approve the design.' },
  { label: 'Delivery date', question: 'How will I know when my desk is coming?', page: 1, line: 1, answer: 'Their delivery team will email you to agree on a date.' },
  { label: 'Before packing', question: 'What does Cedar Works do before packing my desk?', page: 0, line: 2, answer: 'They check the finished desk before they pack it.' },
];


const introHeadings = ['Ask the LLM about Cedar Works.', 'The LLM alone', 'Add the PDF to ChatGPT.', 'Find the passage that answers the question.', 'Same LLM. Now it can answer.'];

function DeskDrawing() {
  return <div className="desk-print" role="img" aria-label="A furniture drawing for a custom desk at Cedar Works">
    <span>Cedar Works</span><div className="desk-drawing" aria-hidden="true"><i/><b/><em/></div><small>Custom desk</small>
  </div>;
}

export default function CompanyRetrieval({step, practice = false}:{step:number; practice?:boolean}) {
  const [choice,setChoice] = useState(0);
  const explore = practice && step === 5;
  const missingFee = explore && choice === examples.length;
  const example = examples[explore && !missingFee ? choice : Number(practice && step >= 3)];
  const page = guide.pages[example.page];
  const source = 'p. ' + (example.page + 1);
  const searching = step === 3 || (practice && step === 1);
  const answering = step === 4 || explore || (practice && step === 2);
  const attaching = !practice && step === 2;
  const heading = (practice ? practiceHeadings : introHeadings)[step];

  if (!practice && step === 5) {
    return <article className="beat company-lesson">
      <header><small>LLM + knowledge base</small><h1>Where did the answer come from?</h1></header>
      <div className="guide-handoff">
        <section><span className="guide-file-icon" aria-hidden="true">PDF</span><h2>The knowledge base holds the facts.</h2><p>Here, it’s the Cedar Works order guide.</p></section>
        <div className="guide-handoff-link"><small>RAG finds the passage</small><i aria-hidden="true"/></div>
        <section><img src="/logos/openai.svg" alt=""/><h2>The LLM writes the answer.</h2><p>It uses that passage to explain when your desk will be built.</p></section>
      </div>
    </article>;
  }

  return <article className="beat company-lesson">
    <header><small>{practice ? 'Part 7 · RAG' : step === 4 ? 'RAG · Retrieval-augmented generation' : 'Cedar Works · Fictional furniture company'}</small><h1>{heading}</h1></header>
    {explore && <Picks label="Choose a company question" options={[...examples.map(item => item.label), 'Delivery fee']} choice={choice} onPick={setChoice}/>}
    {step === 0 ? <div className="company-opening"><DeskDrawing/><div><small>A customer asks</small><blockquote>{example.question}</blockquote></div></div> : !attaching &&
      <div className="company-question"><small>Customer</small><strong>{missingFee ? 'How much does delivery cost?' : example.question}</strong></div>}
    {!practice && step === 1 && <div className="company-evidence">
      <img src="/logos/openai.svg" alt="OpenAI"/>
      <section className="company-reply"><small>LLM · OpenAI</small><strong>“I don’t know how Cedar Works handles orders. Could you share their order guide?”</strong></section>
    </div>}
    {attaching && <>
      <section className="guide-chat" aria-label="Example ChatGPT conversation">
        <div className="guide-chat-name"><img src="/logos/openai.svg" alt=""/>ChatGPT</div>
        <div className="guide-chat-message">
          <a className="guide-chat-file" href="/foundations/cedar-works-order-guide.pdf" target="_blank" rel="noreferrer">
            <b aria-hidden="true">PDF</b><span>{guide.title}.pdf</span>
          </a>
          <p>{example.question}</p>
        </div>
      </section>
      <p>The guide explains how Cedar Works handles orders. Now ChatGPT can use it to answer your question.</p>
    </>}
    {searching && <>
      <div className="company-files">
        {guide.pages.map((doc, d) => <section className="company-file" key={doc.title}>
          <small>{guide.title}.pdf · p. {d + 1}</small><h2>{doc.title}</h2>
          <ul>{doc.rows.map((row,i) => <li key={row} className={d === example.page && i === example.line ? 'company-hit' : ''} style={{'--scan-delay':(.18 + d*.73 + i*.23)+'s'} as CSSProperties}>{row}</li>)}</ul>
        </section>)}
      </div><p>The app finds the passage that answers this customer’s question and sends both to the LLM.</p>
    </>}
    {missingFee && <div className="company-delivery" aria-live="polite">
      <section className="company-paper"><small>Searched the order guide</small><h2>Delivery · p. 2</h2><p>This page covers wrapping, dates and access. It gives no price.</p></section>
      <div className="company-transfer"><img src="/logos/openai.svg" alt=""/><strong>Same LLM</strong></div>
      <section className="company-reply"><small>Answer</small><strong>The guide doesn’t list a delivery fee. Ask Cedar Works for a quote.</strong></section>
    </div>}
    {answering && !missingFee && <>
      <div className="company-delivery" key={example.label} aria-live="polite">
        <section className="company-paper"><small>{page.title} · {source}</small><q>{page.rows[example.line]}</q></section>
        <div className="company-transfer"><span aria-hidden="true">→</span><img src="/logos/openai.svg" alt=""/><strong>Same LLM · OpenAI</strong></div>
        <section className="company-reply"><small>Answer</small><strong>{example.answer}</strong><span>Source · {guide.title}, {source}</span></section>
      </div>
      <p>{practice ? 'You can check the answer against the passage in the guide.' : 'That’s RAG. The app retrieves a passage from the PDF. The LLM uses it to write the answer.'}</p>
    </>}
  </article>;
}
