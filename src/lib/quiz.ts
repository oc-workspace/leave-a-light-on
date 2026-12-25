import type { QuizFinding, QuizQuestion } from '@/types/content';

const MAX_STEPS = 3;

/** 只做归类，不计分。身体状况相关的建议永远排在最前面。 */
export function summarizeQuiz(questions: QuizQuestion[], answers: number[]) {
  const findings = questions.flatMap((question, index) => {
    const finding = question.options[answers[index]]?.finding;
    return finding ? [{ id: question.id, ...finding }] : [];
  });
  const textOf = (side: QuizFinding['side']) =>
    findings.filter((finding) => finding.side === side).map((finding) => finding.text);
  const steps = [...findings]
    .sort((a, b) => Number(b.id === 'body') - Number(a.id === 'body'))
    .flatMap((finding) => (finding.step ? [finding.step] : []))
    .slice(0, MAX_STEPS);
  return { environment: textOf('environment'), self: textOf('self'), steps };
}
