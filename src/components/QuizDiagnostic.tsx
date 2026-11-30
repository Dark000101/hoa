import { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../chem/reactions';

export function QuizDiagnostic() {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const answeredCount = Object.keys(answers).length;
  const correctCount = QUIZ_QUESTIONS.reduce((acc, q) => {
    return acc + (answers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  const handleSelectOption = (questionId: string, optionIdx: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  const handleReset = () => {
    setAnswers({});
  };

  return (
    <section aria-labelledby="quiz-heading" className="mx-auto max-w-[960px] px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h1
            id="quiz-heading"
            className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance]"
          >
            Kiểm tra nhanh & Xử lý lỗi Teachable Machine
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            4 tình huống thực tế hay gặp nhất khi triển khai nhận diện phản ứng hóa học trên lớp.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-xs text-slate-500">Kết quả hiện tại</div>
            <div className="font-mono text-lg font-bold tabular-nums text-slate-900">
              {correctCount} / {QUIZ_QUESTIONS.length} câu đúng
            </div>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Làm lại</span>
          </button>
        </div>
      </div>

      <div className="mt-6 space-y-5">
        {QUIZ_QUESTIONS.map((q, qIdx) => {
          const selected = answers[q.id];
          const hasAnswered = selected !== undefined;
          const isCorrect = selected === q.correctIndex;

          return (
            <article
              key={q.id}
              className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
            >
              <h2 className="font-display text-base font-semibold text-slate-900">
                Câu 0{qIdx + 1}. {q.question}
              </h2>

              <div className="mt-4 space-y-2">
                {q.options.map((opt, optIdx) => {
                  const isPicked = selected === optIdx;
                  const isRightAnswer = optIdx === q.correctIndex;

                  let buttonStyle =
                    'border-slate-200 bg-white text-slate-800 hover:bg-slate-50';
                  if (hasAnswered) {
                    if (isRightAnswer) {
                      buttonStyle =
                        'border-emerald-300 bg-emerald-50 text-emerald-950 font-medium';
                    } else if (isPicked) {
                      buttonStyle = 'border-rose-300 bg-rose-50 text-rose-950';
                    } else {
                      buttonStyle = 'border-slate-200 bg-white text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => handleSelectOption(q.id, optIdx)}
                      aria-pressed={isPicked}
                      className={`flex w-full items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors ${buttonStyle}`}
                    >
                      <span>{opt}</span>
                      {hasAnswered && isRightAnswer && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
                      )}
                      {hasAnswered && isPicked && !isRightAnswer && (
                        <XCircle className="h-4 w-4 shrink-0 text-rose-700" />
                      )}
                    </button>
                  );
                })}
              </div>

              {hasAnswered && (
                <div
                  role="status"
                  className={`mt-4 rounded-lg border p-3.5 text-xs leading-relaxed ${
                    isCorrect
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                      : 'border-amber-200 bg-amber-50 text-amber-900'
                  }`}
                >
                  <strong className="font-semibold">
                    {isCorrect ? 'Chính xác: ' : 'Giải thích đáp án đúng: '}
                  </strong>
                  <span>{q.explanation}</span>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {answeredCount === QUIZ_QUESTIONS.length && (
        <div className="mt-6 rounded-xl border border-sky-200 bg-sky-50 p-5 text-sm text-sky-950">
          Bạn đã hoàn thành toàn bộ {QUIZ_QUESTIONS.length} câu kiểm tra với kết quả{' '}
          <strong className="font-mono tabular-nums">
            {correctCount}/{QUIZ_QUESTIONS.length}
          </strong>
          . Hãy quay lại mục <strong>Phòng thí nghiệm</strong> để nạp trực tiếp liên kết mô hình Teachable Machine của bạn.
        </div>
      )}
    </section>
  );
}
