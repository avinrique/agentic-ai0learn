'use client';
import RetrievalFilm from '@/components/animations/foundation-lessons/RetrievalFilm';
import ConceptLayout from '@/components/layout/ConceptLayout';
import RagPlayground from '@/components/animations/playgrounds/RagPlayground';
const practiceSteps = [{animationTrigger:'playground', explanation:'Search a sample company handbook and inspect the passages used for the answer.'}];

export default function RagPage({searchParams}: {searchParams: {view?: string}}) {
  if (searchParams.view !== 'practice') return <RetrievalFilm/>;
  return (
    <ConceptLayout
      title="RAG (Retrieval-Augmented Generation)"
      description="Give your LLM access to private data by injecting documents into the prompt."
      steps={practiceSteps}
      animationPanel={<div className="relative h-full overflow-auto"><div className="relative h-full min-h-[600px] min-w-[760px]"><RagPlayground /></div></div>}
      lessonId="rag"
    />
  );
}
