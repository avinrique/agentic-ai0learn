export type Frame = { title: string; openingStep?: number; reveals?: number; caption: string; label: string; items: string[]; bars?: number[] };
export type Topic = { id: string; name: string; introductory?: boolean; frames: Frame[] };

export const featuredMakers = [
  ['openai', 'OpenAI', 'GPT'], ['presenter/claude', 'Anthropic', 'Claude'], ['presenter/gemini', 'Google', 'Gemini'],
] as const;

export const moreMakers = [
  ['meta', 'Meta', 'Llama'], ['mistral', 'Mistral AI', 'Mistral Large'],
  ['deepseek', 'DeepSeek', 'DeepSeek-R1'], ['xai', 'xAI', 'Grok'],
  ['alibabacloud', 'Alibaba Cloud', 'Qwen'], ['microsoft', 'Microsoft', 'Phi'],
  ['aws', 'Amazon', 'Nova'], ['nvidia', 'NVIDIA', 'Nemotron'],
  ['moonshot', 'Moonshot AI', 'Kimi'], ['cohere', 'Cohere', 'Command A'],
  ['ibm', 'IBM', 'Granite'], ['zai', 'Z.ai', 'GLM'],
  ['baidu', 'Baidu', 'ERNIE'], ['tencent', 'Tencent', 'Hunyuan'],
  ['minimax', 'MiniMax', 'MiniMax M2'], ['bytedance', 'ByteDance', 'Seed-OSS'],
  ['ai21', 'AI21 Labs', 'Jamba'], ['ai2', 'Ai2', 'OLMo'],
  ['huggingface', 'Hugging Face', 'SmolLM'], ['liquid', 'Liquid AI', 'LFM2'],
] as const;

export const learningBeats = [
  ['How does text reach the model?', 'The grinder splits text into pieces called tokens. The model reads those pieces as numbers. We save “tea” to check its guess.'],
  ['Can it guess the covered word?', 'The model sees “She poured a cup of”. Coffee would fit. What did the author actually write?'],
  ['The book gives it feedback.', 'The model guessed “coffee”, but the book says “tea”. Training adjusts the model to give the word in the book a higher chance next time.'],
  ['How big can a model be?', 'Huge collections of text supply the practice. The numbers adjusted during practice are called parameters. A large model can have billions of them.'],
  ['What comes next?', 'After training, the model uses what it learned to predict the next piece of text. That piece is called a token.'],
] as const;

export const topics: Topic[] = [
  { id: 'what-is-llm', name: 'What is an LLM?', introductory: true, frames: [
    { openingStep: 0, title: 'What is an LLM?', caption: '', label: '', items: [] },
    { openingStep: 1, title: 'Large', reveals: 2, caption: '“Large” tells you about size. During training, the model adjusts billions of numbers called parameters.', label: '', items: [] },
    { openingStep: 2, title: 'Language', reveals: 2, caption: 'What does “bank” mean here? Look at the words around it.', label: '', items: [] },
    { openingStep: 3, title: 'Model', reveals: 2, caption: 'A model is a program that learns patterns from examples. What would it do with “fox”?', label: '', items: [] },
    { openingStep: 12, title: 'A model can finish your message.', caption: '', label: '', items: [] },
    { openingStep: 15, title: 'Ask ChatGPT for help.', reveals: 2, caption: '', label: '', items: [] },
    { openingStep: 5, title: 'Where does training text come from?', reveals: 5, caption: '', label: '', items: [] },
    { openingStep: 6, title: learningBeats[0][0], reveals: 2, caption: '', label: '', items: [] },
    { openingStep: 4, title: 'Who builds these models?', reveals: 2, caption: '', label: '', items: [] },
    { openingStep: 13, title: 'What is RAG?', reveals: 3, caption: '', label: '', items: [] },
    { openingStep: 14, title: 'What is an AI agent?', reveals: 3, caption: '', label: '', items: [] },
  ] },
  { id: 'next-token', name: 'Next-token prediction', frames: [
    { openingStep: 9, title: 'Predict the missing piece.', caption: '', label: '', items: [] },
    { openingStep: 10, title: 'Feed the new token back in.', caption: '', label: '', items: [] },
    { openingStep: 7, title: 'Each token gets a list of numbers.', caption: '', label: '', items: [] },
    { openingStep: 8, title: learningBeats[1][0], reveals: learningBeats.length - 1, caption: '', label: '', items: [] },
  ] },
  { id: 'rag', name: 'Retrieval-Augmented Generation', frames: [
    { title: 'What is RAG?', caption: 'A railway can give an assistant access to its handbook. A question starts a search for a relevant passage.', label: 'Passenger question', items: ['Can I bring a folding bike on board?'] },
    { title: 'Open the handbook to the right page.', caption: 'Two sections mention luggage. The bicycle question needs section 4. The app sends that passage to the model along with the question.', label: 'Example handbook · §4', items: ['Can I bring a folding bike?', '§8 · Report lost luggage at the service desk.', '§4 · Folded bicycles may travel in the luggage area.'] },
    { title: 'Where did that answer come from?', caption: 'Choose a question and follow its section number into the answer. Searching first and using what was found to write the reply is called RAG.', label: 'Grounded response', items: ['Yes. Fold it and use the luggage area.', 'Source: handbook §4'] }
  ] },
  { id: 'agents', name: 'Agents & Tools', frames: [
    { title: 'What is an AI agent?', caption: 'Give the model a timetable tool. It can now ask for a train, read the result, and decide whether it has enough information to answer.', label: 'Tools an application can offer', items: ['Run code','Browse','Call APIs'] },
    { openingStep: 11, title: 'When does my train actually leave?', caption: '', label: '', items: [] },
    { title: 'Look up the departure.', caption: 'A passenger asks for today’s departure. Choose a train. The model names it in a tool request, and the app runs the lookup.', label: 'Example tool request', items: ['River Express','lookup_departure'] },
    { title: 'Answer from the result.', caption: 'The timetable sends a record back through the app. The assistant can now answer using the updated departure.', label: 'Simulated timetable', items: ['River Express','14:20'] }
  ] },
  { id: 'temperature', name: 'Temperature', frames: [
    { title: 'How predictable is the next word?', caption: 'Say a word that fits. Could someone finish the exact same sentence a different way?', label: '', items: [] },
    { title: 'What happens at low temperature?', caption: '', label: '', items: [] },
    { title: 'What changes when you turn it up?', caption: '', label: '', items: [] }
  ] },
  { id: 'context-memory', name: 'Context & Memory', frames: [
    { title: 'A passenger asks the station guide.', caption: 'Read their conversation from top to bottom. Notice how the passenger names the train only once.', label: 'Latest message', items: ['When does it leave?'] },
    { title: 'What does “it” refer to?', caption: 'Find the words in the earlier conversation that tell you what the passenger means. Could you tell from the last line alone?', label: 'Messages sent together', items: ['I’m taking the River Express.', 'When does it leave?'] },
    { title: 'What changes when history is included?', caption: 'Keep the question fixed. Include or omit the earlier message. The model can only use the messages and other information supplied for this reply.', label: 'One way to pack the next request', items: ['Summary: River Express trip', 'Recent turns', 'New question'] }
  ] },
  { id: 'system-prompts', name: 'System Prompts', frames: [
    { title: 'Who decides how the guide replies?', caption: 'A system prompt is an instruction the app gives the model. This station app asks it to write every departure in 24-hour time.', label: 'System instruction', items: ['You are a station guide. Use 24-hour time.'] },
    { title: 'What should the guide say?', caption: 'The passenger supplies the ticket time. The app has already told the guide how to write it. Try converting it before the next step.', label: 'User message', items: ['Use 24-hour time.', 'My ticket says 2:20 PM. What time is that?'] },
    { title: 'Same ticket, different clock.', caption: 'Switch the clock format. Both replies describe the same afternoon departure. The app supplies the formatting instruction alongside the passenger’s message.', label: 'Assistant response', items: ['2:20 PM', '14:20'] }
  ] },
  { id: 'prompt-writing', name: 'Writing Good Prompts', frames: [
    { title: 'What would a good answer look like?', caption: 'Does the passenger need a platform, a departure time, or a refund? The assistant would have to guess.', label: 'First attempt', items: ['Help me with this train.'] },
    { title: 'Supply the task and the facts.', caption: 'Give the assistant the ticket to read. Then tell it which two details you need and how to display them.', label: 'Revised request', items: ['Ticket: River Express, 14:20, platform 3.', 'Extract departure and platform in one line.'] },
    { title: 'Check the result against the request.', caption: 'Keep the ticket fixed and switch the request. The specific version tells the assistant exactly which details to extract.', label: 'Example response', items: ['14:20 · Platform 3'] }
  ] },
  { id: 'hallucination', name: 'Hallucination', frames: [
    { title: 'Would you board on this answer?', caption: 'The answer gives a precise platform number. What record would you want to see before walking to platform 7?', label: 'Example model output', items: ['“Your train leaves from platform 7.”'] },
    { title: 'Compare the claim with the source.', caption: 'Read the platform field. The board has a departure time but still lists the platform as pending.', label: 'Example station record', items: ['“Platform 7.”', 'River Express · 14:20 · Platform pending'] },
    { title: 'Which claim can you verify?', caption: 'Check the platform, then the time. The board supports the time. Claiming a platform as fact would introduce an unsupported detail.', label: 'Supported response', items: ['Departure is 14:20.', 'Check the board for the platform.'] }
  ] }
];
