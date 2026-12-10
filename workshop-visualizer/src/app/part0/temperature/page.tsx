'use client';
import ConceptLayout from '@/components/layout/ConceptLayout';
import TemperatureAnim from '@/components/animations/TemperatureAnim';
import { temperatureSteps } from '@/data/concept-steps';

export default function TemperaturePage() {
  return (
    <ConceptLayout illustrated
      title="Temperature"
      description="Why we adjust sampling, and how it changes the next token."
      steps={temperatureSteps}
      animationPanel={<TemperatureAnim />}
      lessonId="temperature"
    />
  );
}
