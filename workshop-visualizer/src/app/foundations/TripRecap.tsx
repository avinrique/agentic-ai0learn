export const tripExamples = [
  { tool: 'Language model', question: 'Finish my message', input: 'I’m on the train. See you', result: 'soon!', detail: 'Adds a likely next piece of text.' },
  { tool: 'Retrieval + model', question: 'How does Cedar Works handle desk orders?', input: 'Order guide · p. 1', result: 'They send a drawing for approval before building.', detail: 'Finds the relevant passage and answers from it.' },
  { tool: 'Agent with a tool', question: 'Has my train been delayed?', input: 'River Express · timetable lookup', result: 'New departure 14:20', detail: 'Asks the timetable tool for a fresh result.' },
];

export default function TripRecap({ reveal }: { reveal: number }) {
  return <article className="beat trip-recap">
    <small>Putting it together</small>
    <h1>What did each system do?</h1>
    <div className="trip-jobs">
      {tripExamples.slice(0, reveal + 1).map(({ tool, question, input, result, detail }, i) => (
        <section key={tool}>
          <small>{tool}</small>
          <img className="trip-object" src={['/logos/openai.svg', '/foundations/mini-handbook.webp', '/foundations/mini-train.webp'][i]} alt="" />
          <h2>{question}</h2>
          <div className={'trip-prop prop-' + i}><span>{input}</span><strong>{result}</strong></div>
          <p>{detail}</p>
        </section>
      ))}
    </div>
  </article>;
}
