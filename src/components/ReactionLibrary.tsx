import { useState } from 'react';
import { ArrowRight, Printer } from 'lucide-react';
import {
  CHEMICAL_CARDS,
  CHEMICAL_REACTIONS,
  type CurriculumChapter,
} from '../chem/reactions';

interface ReactionLibraryProps {
  onLoadReactionToLab: (cardIds: string[]) => void;
}

const CHAPTER_FILTERS: { id: 'all' | CurriculumChapter; label: string }[] = [
  { id: 'all', label: `Tất cả (${CHEMICAL_REACTIONS.length})` },
  { id: 'Chương 1 · Este – Lipit', label: 'Ch.1 Este – Lipit' },
  { id: 'Chương 2 · Cacbohiđrat', label: 'Ch.2 Cacbohiđrat' },
  { id: 'Chương 3 · Amin – Protein', label: 'Ch.3 Amin – Protein' },
  { id: 'Chương 4 · Polime', label: 'Ch.4 Polime' },
  { id: 'Vô cơ · Cơ bản', label: 'Vô cơ cơ bản' },
];

export function ReactionLibrary({ onLoadReactionToLab }: ReactionLibraryProps) {
  const [filter, setFilter] = useState<'all' | CurriculumChapter>('all');

  const visibleReactions =
    filter === 'all'
      ? CHEMICAL_REACTIONS
      : CHEMICAL_REACTIONS.filter((r) => r.chapter === filter);

  return (
    <section aria-labelledby="library-heading" className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6">
      <div className="flex flex-col justify-between gap-4">
        <div className="max-w-2xl">
          <h1
            id="library-heading"
            className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance]"
          >
            Thư viện {CHEMICAL_REACTIONS.length} phản ứng Hóa 12 & Cơ bản
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            Bao gồm đầy đủ phản ứng trọng tâm từ Chương 1 đến Chương 4 SGK Hóa học 12 cùng {CHEMICAL_CARDS.length} mẫu thẻ nhận diện Teachable Machine.
          </p>
        </div>

        <div
          role="group"
          aria-label="Lọc theo chương sách giáo khoa"
          className="flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1 self-start"
        >
          {CHAPTER_FILTERS.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilter(cat.id)}
              aria-pressed={filter === cat.id}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                filter === cat.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Reactions Grid */}
      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleReactions.map((reaction) => (
          <article
            key={reaction.id}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5"
          >
            <div className="space-y-3">
              <div>
                <h2 className="font-display text-base font-bold text-slate-900">
                  {reaction.title}
                </h2>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span>{reaction.chapter}</span>
                  <span aria-hidden="true">·</span>
                  <span className="capitalize">{reaction.category}</span>
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs font-semibold text-slate-900">
                {reaction.equation}
              </div>

              <p className="text-xs leading-relaxed text-slate-600">
                {reaction.phenomenon}
              </p>

              <div className="border-t border-slate-100 pt-2.5 text-xs text-slate-600">
                <strong className="font-semibold text-slate-800">Lớp AI cần tạo: </strong>
                <span className="font-mono text-slate-700">
                  {reaction.requiredCardIds.map((id) => `The_${id}`).join(', ')}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onLoadReactionToLab(reaction.requiredCardIds)}
              className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-sky-700"
            >
              <span>Nạp vào phòng thí nghiệm</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </article>
        ))}
      </div>

      {/* Printable Specimen Card Templates */}
      <div className="mt-10 rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Bộ mẫu thiết kế Thẻ Hóa Chất để in và chụp ảnh huấn luyện
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Mỗi thẻ kết hợp màu khung, hình khối đặc trưng và chữ in đậm để Teachable Machine đạt độ chính xác trên 95%.
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 whitespace-nowrap transition-colors hover:bg-slate-50 print:hidden"
          >
            <Printer className="h-3.5 w-3.5 text-sky-600" />
            <span>In bộ thẻ mẫu</span>
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CHEMICAL_CARDS.map((card) => (
            <div
              key={card.id}
              className="flex items-start gap-3.5 rounded-lg border border-slate-200 bg-slate-50/60 p-4"
            >
              <div
                className="flex h-16 w-20 shrink-0 flex-col items-center justify-center rounded-md border-2 bg-white px-1.5 text-center font-mono"
                style={{ borderColor: card.cardAccentHex }}
              >
                <span
                  className="text-[11px] font-bold leading-tight"
                  style={{ color: card.cardAccentHex }}
                >
                  {card.symbol}
                </span>
                <span className="mt-0.5 max-w-full truncate text-[9px] text-slate-500">
                  {card.tmClassName}
                </span>
              </div>

              <div className="min-w-0 space-y-1">
                <h3 className="text-sm font-semibold text-slate-900">{card.name}</h3>
                <p className="text-[11px] text-slate-500">
                  {card.stateLabel} · {card.shapeCue}
                </p>
                <p className="text-xs leading-relaxed text-slate-600">
                  {card.trainingTip}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
