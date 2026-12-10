import { useState } from 'react';
import Image from 'next/image';
import { Picks, timetable } from './Examples';
import type { Frame } from './scenes';
import './agent-journey.css';

const instruments = [
  { name: 'Run code', art: 'editor', action: 'Calculate the length of a delay.', example: '14:20 − 14:00', result: '20 minutes' },
  { name: 'Browse', art: 'browser', action: 'Open the station’s service notice.', example: 'Station notices', result: 'River Express delayed' },
  { name: 'Call APIs', art: 'api', action: 'Ask the timetable for a departure.', example: 'River Express', result: '14:20' },
];

type Props = { step: number; train: number; chooseTrain: (n: number) => void; frame: Frame };

function ToolShelf() {
  const [selected, setSelected] = useState(2);
  const instrument = instruments[selected];
  return <div className="aj-shelf">
    <div className="aj-shelf-tools" role="group" aria-label="Explore available tools">
      {instruments.map((item, index) => <button type="button" key={item.art} aria-pressed={index === selected} onClick={() => setSelected(index)}>
        <Image unoptimized src={'/foundations/' + item.art + '.webp'} width={512} height={512} alt="" />
        <span>{item.name}</span>
      </button>)}
    </div>
    <div className="aj-tool-demo" aria-live="polite">
      <strong>{instrument.action}</strong>
      <div key={selected}><span>{instrument.example}</span><i aria-hidden="true">→</i><b>{instrument.result}</b></div>
    </div>
  </div>;
}

function DeliveryRoute({ name, time, returning }: { name: string; time: string; returning: boolean }) {
  const stops = returning
    ? [['model', 'Model', 'Writes reply'], ['app', 'App', 'Returns record'], ['board', 'Timetable', time]]
    : [['model', 'Model', 'Names the train'], ['app', 'App', 'Runs the tool'], ['board', 'Timetable', 'Finds record']];
  return <div className="aj-route" key={name + returning} role="group" aria-label={returning ? 'Timetable to app to model' : 'Model to app to timetable'}>
    <div className="aj-stations">
      {stops.map(([kind, label, detail]) => <div className="aj-stop" key={kind}>
        <div className={'aj-icon aj-' + kind} aria-hidden="true">
          {kind === 'model' ? <i>✳</i> : kind === 'app' ? <i>›_</i> : <i>{returning ? time : 'DEP'}</i>}
        </div>
        <b>{label}</b><span>{detail}</span>
      </div>)}
    </div>
    <div className="aj-track-bed" aria-hidden="true">
      <div className="aj-rail"><i/><i/><i/>
        <span className="aj-train">
          <Image unoptimized src="/foundations/mini-train.webp" width={512} height={512} alt="" draggable={false}/>
        </span>
      </div>
    </div>
  </div>;
}

export default function AgentJourney({ step, train, chooseTrain, frame }: Props) {
  const service = timetable[train];
  const returning = step === 2;
  return <article className={'beat aj-lesson aj-phase-' + step}>
    <div className="aj-lead"><small>Agents &amp; tools</small><h1>{frame.title}</h1>
      <p>{step === 0 ? 'An agent can choose a tool to do a job. Ask when your train leaves and it can check the timetable.' : frame.caption}</p>
      {step === 1 && <Picks label="Train to look up" options={timetable.map(row => row.name)} choice={train} onPick={chooseTrain}/>}
    </div>
    {step === 0 ? <ToolShelf/> : <section className="aj-manifest" aria-label="Simulated station timetable lookup">
      <div className="aj-sign"><span><i aria-hidden="true"/>Simulated station</span><b>{returning ? 'Incoming result' : 'Outgoing request'}</b></div>
      <DeliveryRoute name={service.name} time={service.time} returning={returning}/>
      {returning ? <div className="aj-document aj-return">
        <div className="aj-record"><span>Matched record</span><b>{service.name}</b><time>{service.time}</time></div>
        <div className="aj-reply"><span>Assistant reply</span><strong>“The {service.name} leaves at {service.time}.”</strong></div>
      </div> : <div className="aj-document aj-request" aria-live="polite">
        <div><span>Passenger</span><strong>“When does the {service.name} leave?”</strong></div>
        <div><span>Tool request</span><code>lookup_departure(<wbr/><b>&quot;{service.name}&quot;</b>)</code></div>
      </div>}
    </section>}
  </article>;
}
