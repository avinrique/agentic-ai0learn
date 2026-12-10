export type Frame = { title: string; caption: string; label: string; items: string[]; bars?: number[] };
export type Topic = { id: string; name: string; frames: Frame[] };

export const topics: Topic[] = [
  { id: 'what-is-llm', name: 'What is an LLM?', frames: [
    { title: 'What is an LLM?', caption: '', label: '', items: [] },
    { title: 'Large language model', caption: 'A model trained to find patterns in language.', label: 'Models you may have used', items: ['ChatGPT','Claude','Gemini'] },
    { title: 'How does it learn?', caption: 'During training, predictions are compared with actual text. The model adjusts its weights, over and over.', label: 'Training examples', items: ['Books','Web pages','Code'] },
    { title: 'Once upon a…', caption: 'What would you put in the blank?', label: 'Your prediction', items: [] },
    { title: 'Once upon a time', caption: 'The model scores possible next tokens, selects one, then uses it to predict again.', label: 'One possible continuation', items: ['time','hill','winter'] },
    { title: 'Can it check a timetable?', caption: 'A model can generate a convincing departure time from patterns in text. A current timetable requires a source.', label: 'A question about the world', items: [] }
  ] },
  { id: 'agents', name: 'Agents & Tools', frames: [
    { title: 'What if it could act?', caption: 'An agent can ask its application to run tools. Each result becomes input for its next decision.', label: 'Tools an application can offer', items: ['Run code','Browse','Call APIs'] },
    { title: 'Look up the departure.', caption: 'The model requests a timetable lookup. The application calls the tool with the train name.', label: 'Example tool request', items: ['River Express','lookup_departure'] },
    { title: 'Answer from the result.', caption: 'The model receives the departure time from the tool and uses it in its answer.', label: 'Simulated timetable', items: ['River Express','14:20'] }
  ] },
  { id: 'temperature', name: 'Temperature', frames: [
    { title: 'How predictable is the next word?', caption: 'Try finishing “The train rolled into the …”. Temperature changes the spread of probabilities before sampling.', label: 'Same prompt each time', items: ['The train rolled into the', '…'] },
    { title: 'Cooler sampling concentrates the odds.', caption: 'One likely choice dominates. Repeated runs are more likely to pick the same token.', label: 'Illustrative low temperature', items: ['station', 'valley', 'mist'], bars: [88, 9, 3] },
    { title: 'Warmer sampling spreads the odds.', caption: 'Less likely tokens get a larger share. The most likely token can still win.', label: 'Illustrative higher temperature', items: ['station', 'valley', 'mist'], bars: [51, 29, 20] }
  ] },
  { id: 'context-memory', name: 'Context & Memory', frames: [
    { title: 'What does “it” refer to?', caption: 'Read this message on its own. Which train does the passenger mean?', label: 'Latest message', items: ['When does it leave?'] },
    { title: 'Put the earlier turn back in view.', caption: 'A chat application can include earlier turns in the next request. Now the reference has a meaning.', label: 'Messages sent together', items: ['I’m taking the River Express.', 'When does it leave?'] },
    { title: 'Context has a limit.', caption: 'As a chat grows, the app may keep recent messages and summarize older ones to fit the context window.', label: 'One way to pack the next request', items: ['Summary: River Express trip', 'Recent turns', 'New question'] }
  ] },
  { id: 'system-prompts', name: 'System Prompts', frames: [
    { title: 'Give the assistant a standing instruction.', caption: 'The application can supply instructions that guide the assistant across user turns.', label: 'System instruction', items: ['You are a station guide. Use 24-hour time.'] },
    { title: 'Add the passenger’s question.', caption: 'The user supplies the task. The system instruction still guides the form of the answer.', label: 'User message', items: ['My ticket says 2:20 PM. What time is that?'] },
    { title: 'See the instruction in the answer.', caption: 'The time comes from the ticket. The instruction determines how the assistant expresses it.', label: 'Assistant response', items: ['2:20 PM', '14:20'] }
  ] },
  { id: 'prompt-writing', name: 'Writing Good Prompts', frames: [
    { title: 'What would a good answer look like?', caption: 'Ask the room what information is missing before revealing the next prompt.', label: 'First attempt', items: ['Help me with this train.'] },
    { title: 'Supply the task and the facts.', caption: 'Specify the source, what to extract, and how you want it returned.', label: 'Revised request', items: ['Ticket: River Express, 14:20, platform 3.', 'Extract departure and platform in one line.'] },
    { title: 'Check the result against the request.', caption: 'Both requested fields fit in one line. Each value can be checked against the supplied ticket.', label: 'Example response', items: ['14:20 · Platform 3'] }
  ] },
  { id: 'hallucination', name: 'Hallucination', frames: [
    { title: 'Would you board on this answer?', caption: 'A fluent answer can include an invented detail. Ask which part needs evidence.', label: 'Example model output', items: ['“Your train leaves from platform 7.”'] },
    { title: 'Compare the claim with the source.', caption: 'The timetable gives a departure time. It has no platform assignment.', label: 'Example station record', items: ['River Express · 14:20', 'Platform pending'] },
    { title: 'Make uncertainty visible.', caption: 'A grounded answer reports the available fact and identifies the missing one.', label: 'Supported response', items: ['Departure is 14:20.', 'Check the board for the platform.'] }
  ] },
  { id: 'rag', name: 'Retrieval-Augmented Generation', frames: [
    { title: 'Where is the bicycle policy?', caption: 'A railway can give an assistant access to its handbook. A question starts a search for a relevant passage.', label: 'Passenger question', items: ['Can I bring a folding bike on board?'] },
    { title: 'Retrieve a relevant passage.', caption: 'The application adds the selected passage to the model’s input alongside the question.', label: 'Example handbook · §4', items: ['“Folded bicycles may travel in the luggage area.”'] },
    { title: 'Answer with evidence.', caption: 'The model uses the supplied passage to answer. The citation lets the passenger check the wording.', label: 'Grounded response', items: ['Yes. Fold it and use the luggage area.', 'Source: handbook §4'] }
  ] }
];
