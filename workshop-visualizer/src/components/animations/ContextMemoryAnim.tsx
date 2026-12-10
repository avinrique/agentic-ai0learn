'use client';
import { motion } from 'framer-motion';
import { useState } from 'react';
import './workshop-scenes.css';
import { useConceptStore } from '@/stores/conceptStore';
import ContextMemoryPlayground from './playgrounds/ContextMemoryPlayground';

const spring = { type: 'spring' as const, damping: 25, stiffness: 120 };
const smooth = { duration: 0.6, ease: 'easeInOut' as const };

interface Msg {
  role: string;
  content: string;
}

const conversationMessages: Msg[] = [
  { role: 'system', content: 'You are a helpful assistant.' },
  { role: 'user', content: 'What is Python?' },
  { role: 'assistant', content: 'Python is a programming language...' },
  { role: 'user', content: 'What about JavaScript?' },
  { role: 'assistant', content: 'JavaScript is a web scripting language...' },
  { role: 'user', content: 'Which is better for beginners?' },
];

// Extra conversations for the first-call / response / second-call scenes.

const callExamples: {
  chip: string;
  msgs: Msg[];
  followUpAnswer: string;
  standaloneAnswer: string;
}[] = [
  {
    chip: 'Python vs JavaScript',
    msgs: conversationMessages.slice(0, 4),
    followUpAnswer: 'JavaScript is mainly used for web pages...',
    standaloneAnswer: 'JavaScript is a programming language.',
  },
  {
    chip: 'Remember my name',
    msgs: [
      { role: 'system', content: 'You are a helpful assistant.' },
      { role: 'user', content: 'Hi, my name is Alex.' },
      { role: 'assistant', content: 'Nice to meet you, Alex!' },
      { role: 'user', content: "What's my name?" },
    ],
    followUpAnswer: 'Your name is Alex!',
    standaloneAnswer: 'What name should I use?',
  },
  {
    chip: 'Pancake recipe',
    msgs: [
      { role: 'system', content: 'You are a helpful assistant.' },
      { role: 'user', content: 'Give me a quick pancake recipe.' },
      { role: 'assistant', content: 'Mix flour, eggs and milk, then fry...' },
      { role: 'user', content: 'Can I make it without eggs?' },
    ],
    followUpAnswer: 'Yes! Swap each egg for half a mashed banana.',
    standaloneAnswer: 'Which recipe are you making?',
  },
];

export default function ContextMemoryAnim() {
  const { currentStep, steps } = useConceptStore();
  const s = currentStep;
  const trigger = steps[currentStep]?.animationTrigger;

  const [exampleIndex, setExampleIndex] = useState(1);

  // Cost bar chart animation (illustrative token counts)
  const costBars = [
    { call: 1, tokens: 85 },
    { call: 2, tokens: 127 },
    { call: 3, tokens: 384 },
    { call: 5, tokens: 1200 },
    { call: 10, tokens: 4800 },
    { call: 20, tokens: 12000 },
  ];

  if (s === 7) return <WindowBudget />;
  if (s < 6) {
    return <ConversationRequest key={s} step={s} exampleIndex={exampleIndex} onPick={setExampleIndex} />;
  }

  return (
    <div
      className="h-full w-full relative overflow-hidden"
      style={{
        backgroundImage:
          'radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}
    >
      {/* Step 6: Growing Cost bar chart + real-world cost */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-6"
        animate={{ opacity: s === 6 ? 1 : 0 }}
        transition={spring}
      >
        <p className="text-white/40 text-base font-medium mb-4">
          Input tokens per API call
        </p>
        <div className="flex items-end gap-3 h-36 max-w-lg w-full justify-center">
          {costBars.map((bar, i) => {
            const maxTokens = 12000;
            const heightPct = (bar.tokens / maxTokens) * 100;
            const colorStop =
              i <= 1
                ? '#4a9eff'
                : i <= 3
                  ? '#fbbf24'
                  : '#ef4444';
            return (
              <motion.div
                key={bar.call}
                className="flex flex-col items-center gap-1"
                animate={{
                  opacity: s === 6 ? 1 : 0,
                  y: s === 6 ? 0 : 20,
                }}
                transition={{ ...smooth, delay: i * 0.12 }}
              >
                <motion.div
                  className="w-10 rounded-t-md"
                  style={{ backgroundColor: colorStop }}
                  animate={{
                    height: s === 6 ? `${Math.max(heightPct * 1.6, 8)}px` : '0px',
                  }}
                  transition={{ ...smooth, delay: 0.3 + i * 0.12 }}
                />
                <span className="text-sm text-white/50">
                  Call {bar.call}
                </span>
                <span className="text-xs text-white/30 font-mono">
                  {bar.tokens.toLocaleString()}
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* Why long chats cost more */}
        <motion.div
          className="mt-4 max-w-md w-full rounded-xl border border-accent-gold/30 bg-accent-gold/5 px-4 py-3"
          animate={{ opacity: s === 6 ? 1 : 0, y: s === 6 ? 0 : 10 }}
          transition={{ ...spring, delay: 1.2 }}
        >
          <p className="text-sm text-white/70 text-center font-medium">
            In this example, each new request includes the earlier turns.
          </p>
          <p className="text-sm text-accent-gold text-center mt-1">
            Each repeated message counts toward the next input.
          </p>
          <p className="text-xs text-white/35 text-center mt-2">
            Illustrative token counts. Prices differ by model and change over time.
          </p>
        </motion.div>
      </motion.div>

      {/* ===== ACT 3: THE LIMIT (Steps 7-9) ===== */}

      {/* Step 8: Drop Old Messages */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-6"
        animate={{ opacity: s === 8 ? 1 : 0 }}
        transition={spring}
      >
        <div className="max-w-md w-full">
          <p className="text-sm text-white/40 mb-3 text-center">Strategy 1: <span className="text-white/60 font-semibold">Drop Old Messages</span></p>

          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            {/* System prompt stays */}
            <motion.div
              className="px-3 py-2 rounded-lg border border-accent-purple/40 bg-accent-purple/10 mb-2"
              animate={{ opacity: 1 }}
              transition={spring}
            >
              <span className="text-xs text-accent-purple font-bold">SYSTEM</span>
              <span className="text-xs text-white/50 ml-2">&quot;You are a travel assistant&quot; — Always kept ✓</span>
            </motion.div>

            {/* Real conversation messages fading */}
            {[
              { role: 'User', text: 'Plan a trip to Japan', color: '#4a9eff' },
              { role: 'Asst', text: 'I recommend Tokyo for 3 days...', color: '#4ade80' },
              { role: 'User', text: 'What about food?', color: '#4a9eff' },
              { role: 'Asst', text: 'Try ramen in Shibuya, sushi in Tsukiji...', color: '#4ade80' },
              { role: 'User', text: 'Hotel recommendations?', color: '#4a9eff' },
              { role: 'Asst', text: 'Shinjuku has great options...', color: '#4ade80' },
              { role: 'User', text: 'What about Kyoto?', color: '#4a9eff' },
              { role: 'Asst', text: 'Kyoto has temples and gardens...', color: '#4ade80' },
            ].map((msg, i) => (
              <motion.div
                key={i}
                className="px-2 py-1 rounded mb-1 text-xs border relative overflow-hidden"
                style={{
                  color: `${msg.color}80`,
                  borderColor: i < 6 ? '#ffffff08' : `${msg.color}20`,
                }}
                animate={{
                  opacity: s === 8 ? (i < 6 ? 0.1 : 0.8) : 0.5,
                  height: s === 8 && i < 6 ? '0px' : 'auto',
                  marginBottom: s === 8 && i < 6 ? '0px' : '4px',
                  paddingTop: s === 8 && i < 6 ? '0px' : '4px',
                  paddingBottom: s === 8 && i < 6 ? '0px' : '4px',
                }}
                transition={{ ...smooth, delay: 0.5 + i * 0.08 }}
              >
                <span className="font-bold">{msg.role}:</span> {msg.text}
                {s === 8 && i < 6 && (
                  <motion.span
                    className="absolute right-1 top-0.5 text-xs text-red-400/60"
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 0.8, delay: 0.5 + i * 0.08 }}
                  >
                    dropped
                  </motion.span>
                )}
              </motion.div>
            ))}

            {/* New message */}
            <motion.div
              className="px-2 py-1 rounded text-xs text-accent-blue border border-accent-blue/20 font-semibold"
              animate={{ opacity: s === 8 ? 1 : 0 }}
              transition={{ ...spring, delay: 1.5 }}
            >
              User: Best day trips from Kyoto?
            </motion.div>
          </div>

          {/* Progress bar drops */}
          <div className="mt-3">
            <div className="h-3 bg-navy-900 rounded-full overflow-hidden border border-white/10">
              <motion.div
                className="h-full rounded-full bg-accent-green"
                animate={{ width: s === 8 ? '35%' : '95%' }}
                transition={{ ...smooth, delay: 1.2 }}
              />
            </div>
            <motion.p
              className="text-sm text-accent-green text-center mt-1"
              animate={{ opacity: s === 8 ? 1 : 0 }}
              transition={{ ...spring, delay: 1.5 }}
            >
              Dropped 6 messages — room freed up!
            </motion.p>
          </div>
        </div>
      </motion.div>

      {/* Step 9: Summarize strategy */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-6"
        animate={{ opacity: s === 9 ? 1 : 0 }}
        transition={spring}
      >
        <div className="max-w-lg w-full">
          <p className="text-sm text-white/40 mb-4 text-center">Strategy 2: Summarize</p>

          <div className="flex items-center gap-4">
            {/* Before */}
            <motion.div
              className="flex-1 rounded-xl border border-white/10 bg-white/5 p-3"
              animate={{
                opacity: s === 9 ? 1 : 0,
                x: s === 9 ? 0 : -20,
              }}
              transition={spring}
            >
              <p className="text-sm text-white/30 mb-2">Before (8 messages)</p>
              <div className="space-y-1">
                {Array.from({ length: 8 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="h-3 rounded bg-white/10"
                    animate={{
                      opacity: s === 9 ? (i < 6 ? 0.3 : 0.6) : 0,
                      scaleX: s === 9 ? 0.7 : 1,
                    }}
                    transition={{ ...smooth, delay: 0.5 + i * 0.05 }}
                  />
                ))}
              </div>
              <p className="text-sm text-accent-gold mt-2 text-right">2,400 tokens</p>
            </motion.div>

            {/* Arrow with sparkle */}
            <motion.div
              className="flex flex-col items-center"
              animate={{
                opacity: s === 9 ? 1 : 0,
                scale: s === 9 ? 1 : 0.5,
              }}
              transition={{ ...spring, delay: 0.8 }}
            >
              <span className="text-lg">✨</span>
              <span className="text-white/30 text-lg">→</span>
            </motion.div>

            {/* After */}
            <motion.div
              className="flex-1 rounded-xl border border-accent-purple/30 bg-accent-purple/5 p-3"
              animate={{
                opacity: s === 9 ? 1 : 0,
                x: s === 9 ? 0 : 20,
              }}
              transition={{ ...spring, delay: 1 }}
            >
              <p className="text-sm text-white/30 mb-2">After (3 messages)</p>
              <motion.div
                className="px-2 py-2 rounded border border-accent-purple/30 bg-accent-purple/10 mb-1"
                animate={{
                  opacity: s === 9 ? 1 : 0,
                }}
                transition={{ ...spring, delay: 1.3 }}
              >
                <span className="text-sm text-accent-purple font-bold">SUMMARY:</span>
                <p className="text-xs text-white/50 mt-1 leading-relaxed italic">
                  &quot;User is planning a Japan trip. Discussed Tokyo (3 days), food recs (ramen, sushi), hotels in Shinjuku, and Kyoto temples.&quot;
                </p>
              </motion.div>
              <div className="h-3 rounded bg-accent-blue/20 mb-1" />
              <div className="h-3 rounded bg-accent-green/20" />
              <p className="text-sm text-accent-green mt-2 text-right">380 tokens (saved 84%!)</p>
              <p className="text-xs text-white/30 mt-0.5 text-right">illustrative numbers</p>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* "Try it yourself" playground (mounted only on its step) */}
      {trigger === 'playground' && <ContextMemoryPlayground />}
    </div>
  );
}

const requestScenes = [
  ['Chat transcript', 'How did it know Alex’s name?', 'Look at the last reply. Which earlier message gave the model the answer?'],
  ['Inside the request', 'A chat becomes a list.', 'The app puts messages in order. Each entry has a role and some content. Read the list from top to bottom.'],
  ['Message roles', 'Who said what?', 'The role is part of the input. It tells the model how to interpret each piece of text.'],
  ['API call 1', 'Send the first two messages.', 'The app sends instructions and your first message. The model generates one assistant reply.'],
  ['Between calls', 'The app keeps the reply.', 'The app appends the assistant reply to its local history. That gives it three messages to use on the next turn.'],
  ['API call 2', 'What reaches the model?', 'Keep the follow-up question fixed. Change what the app sends with it and compare the replies.'],
];

function ConversationRequest({ step, exampleIndex, onPick }: {
  step: number;
  exampleIndex: number;
  onPick: (index: number) => void;
}) {
  const [mode, setMode] = useState('Full history');
  const index = step < 3 ? 1 : exampleIndex;
  const example = callExamples[index];
  const [label, title, description] = requestScenes[step];
  const notes = ['Instructions for this conversation', 'What the person said', 'The model’s earlier reply'];
  const [system, first, reply, followUp] = example.msgs;
  let messages = example.msgs;
  let answer = '';
  let heading = 'messages[]';
  if (step === 0) {
    heading = 'Conversation';
    messages = [first, reply, followUp, { role: 'assistant', content: example.followUpAnswer }];
  } else if (step === 2 || step === 4) {
    heading = step === 4 ? 'History stored by the app' : 'Role and content';
    messages = [system, first, reply];
  } else if (step === 3) {
    messages = [system, first];
    answer = reply.content;
  } else if (step === 5) {
    if (mode === 'Question only') messages = [system, followUp];
    if (mode === 'Saved detail') messages = [{ ...system, content: system.content + ' Saved profile: the user’s name is Alex.' }, followUp];
    answer = mode === 'Question only' ? example.standaloneAnswer : example.followUpAnswer;
  }
  return <section className="visual-board request-board">
    <div className="visual-lead">
      <img className="request-logo" src="/logos/openai.svg" alt="" />
      <small>{label}</small><h2>{title}</h2><p>{description}</p>
      {step >= 3 && <div className="visual-switch" aria-label="Conversation examples">{callExamples.map((item, i) =>
        <button key={item.chip} aria-pressed={index === i} onClick={() => { onPick(i); setMode('Full history'); }}>{item.chip}</button>)}</div>}
    </div>
    <div className="request-card">
      {step === 5 && <div className="visual-switch" aria-label="Context sent with the question">{(index === 1 ? ['Full history', 'Question only', 'Saved detail'] : ['Full history', 'Question only']).map(item =>
        <button key={item} aria-pressed={mode === item} onClick={() => setMode(item)}>{item}</button>)}</div>}
      <small>{heading}</small>
      <div key={index + mode} aria-live="polite">
        <div className="request-rows">{messages.map((msg, i) => <div key={i} style={{ animationDelay: (i * 0.14) + 's' }}>
          <code>{msg.role}</code><span>{msg.content}{step === 2 && <em>{notes[i]}</em>}</span>
        </div>)}</div>
        {answer && <div className="request-response" style={{ animationDelay: (messages.length * 0.14) + 's' }}><small>Example reply</small><strong>{answer}</strong></div>}
      </div>
    </div>
  </section>;
}


function WindowBudget() {
  const [history, setHistory] = useState(500);
  const limit = 1000;
  const fixedInput = 100;
  const reserved = 200;
  const free = limit - fixedInput - history - reserved;
  return <section className="visual-board request-board">
    <div className="visual-lead"><small>Context window</small><h2>Will this request fit?</h2>
      <p>Count the instructions, question and chat history. Leave space for the tokens the model can generate.</p></div>
    <div className="choice-lab">
      <small>Example window · 1,000 tokens</small>
      <label htmlFor="history-size">Chat history · {history} tokens</label>
      <input id="history-size" type="range" min="0" max="900" step="50" value={history} onChange={e => setHistory(Number(e.target.value))} />
      <div className="budget-bar" aria-hidden="true">{[fixedInput, history, reserved].map((n,i) =>
        <i key={i} style={{width:n/limit*100+'%'}} />)}</div>
      <p>100 for instructions and question + {history} for history + 200 reserved for the reply</p>
      <div className="request-response" aria-live="polite"><strong>{free < 0 ? Math.abs(free) + ' tokens over budget' : free + ' tokens free'}</strong>
        {free < 0 ? 'Shorten the history or request a shorter reply.' : 'The request fits with the reply space reserved.'}</div>
    </div>
  </section>;
}
