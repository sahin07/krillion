import type { AnswersDiveDay } from '@/lib/krillion-answers-seo/types';
import AnswersPromptModule from './AnswersPromptModule';

export default function AnswersPromptList({ day }: { day: AnswersDiveDay }) {
  return (
    <section className="mx-auto w-full max-w-5xl space-y-8 px-4 py-10 sm:px-6">
      {day.prompts.map((prompt) => (
        <AnswersPromptModule
          key={prompt.id}
          prompt={prompt}
          date={day.date}
          promptCount={day.totals.promptCount}
        />
      ))}
    </section>
  );
}
