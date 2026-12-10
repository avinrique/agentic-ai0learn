import { lessons } from './lessons';

export const workshopTopics = [
  { id: 'foundations', name: 'Foundations', art: 'mini-storybook', description: 'Start with how a language model writes. Then explore how it chooses words and uses your conversation.',
    lessons: lessons.filter(l => l.part === 0 && l.id !== 'agents').map(l => ({
      name: l.shortTitle, href: l.id === 'what-is-llm' ? '/foundations' : l.route,
      status: l.id === 'what-is-llm' ? 'Ready' : l.id === 'temperature' ? 'In development' : '',
    })) },
  { id: 'api-basics', name: 'API Basics', art: 'laptop', description: 'Follow a request from your code to the model and back. Stream a reply, count tokens, and build a conversation.',
    lessons: lessons.filter(l => l.part === 1).map(l => ({ name: l.shortTitle, href: l.route, status: '' })) },
  { id: 'agents', name: 'Agents', art: 'mini-conductor', description: 'Give a model a tool. Watch the app run it and send the result back so the model can decide what to do next.',
    lessons: lessons.filter(l => l.id === 'agents' || l.part >= 2).map(l => ({ name: l.shortTitle, href: l.id === 'agents' ? '/foundations/agents' : l.route, status: '' })) },
];
