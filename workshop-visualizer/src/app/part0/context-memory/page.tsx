'use client';
import ConceptLayout from '@/components/layout/ConceptLayout';
import ContextMemoryAnim from '@/components/animations/ContextMemoryAnim';
import { contextMemorySteps } from '@/data/concept-steps';

export default function ContextMemoryPage() {
  return (
    <ConceptLayout
      title="Context & Memory"
      description="Trace the messages, tokens, and history available to each API call."
      steps={contextMemorySteps}
      animationPanel={<ContextMemoryAnim />}
      lessonId="context-memory"
    />
  );
}
