import CompanyRetrieval from './CompanyRetrieval';
import ConversationLessons from './ConversationLessons';
import EvidenceLessons from './EvidenceLessons';
import Temperature from './Temperature';
import type { Frame, Topic } from './scenes';

type Props = { topic: Topic; step: number; frame: Frame; example: number; onExample: (i: number) => void };

export default function WorkshopScene({ topic, step, frame, example, onExample }: Props) {
  if (topic.id === 'temperature') return <Temperature frame={frame} step={step} example={example} onExample={onExample} />;
  if (topic.id === 'rag') return <CompanyRetrieval step={step} practice/>;
  if (topic.id === 'hallucination') return <EvidenceLessons step={step} frame={frame} />;
  return <ConversationLessons topic={topic} step={step} frame={frame} />;
}
