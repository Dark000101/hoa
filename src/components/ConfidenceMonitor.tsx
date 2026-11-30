import { CheckCircle2, AlertTriangle, Clock, FlaskConical } from 'lucide-react';
import { CHEMICAL_CARDS } from '../chem/reactions';
import { type PredictionScore, type ReactionEvaluation } from '../chem/engine';

interface ConfidenceMonitorProps {
  predictions: PredictionScore[];
  thresholdPct: number;
  onChangeThreshold: (val: number) => void;
  evaluation: ReactionEvaluation;
  onAddPartnerCard: (cardId: string) => void;
  isRealModelActive: boolean;
}

export function ConfidenceMonitor({
  predictions,
  thresholdPct,
  onChangeThreshold,
  evaluation,
  onAddPartnerCard,
  isRealModelActive,
}: ConfidenceMonitorProps) {
  const topPredictions = predictions.slice(0, 6);

  const statusMeta = (() => {
    switch (evaluation.status) {
      case 'REACTING':
        return {
          icon: CheckCircle2,
          badgeText: 'ĐẠT NGƯỠNG · ĐÃ KÍCH HOẠT',
          boxClass: 'border-emerald-200 bg-emerald-50 text-emerald-900',
          iconClass: 'text-emerald-700',
        };
      case 'CONFIRMING':
        return {
          icon: Clock,
          badgeText: 'ĐANG XÁC NHẬN KHUNG HÌNH',
          boxClass: 'border-amber-200 bg-amber-50 text-amber-900',
          iconClass: 'text-amber-700',
        };
      case 'WAITING_PARTNER':
        return {
          icon: FlaskConical,
          badgeText: 'CHỜ CHẤT THAM GIA THỨ 2',
          boxClass: 'border-sky-200 bg-sky-50 text-sky-900',
          iconClass: 'text-sky-700',
        };
      case 'NO_REACTION':
        return {
          icon: AlertTriangle,
          badgeText: 'KHÔNG TẠO PHẢN ỨNG',
          boxClass: 'border-rose-200 bg-rose-50 text-rose-900',
          iconClass: 'text-rose-700',
        };
      default:
        return {
          icon: FlaskConical,
          badgeText: 'SẴN SÀNG NHẬN DIỆN',
          boxClass: 'border-slate-200 bg-slate-50 text-slate-800',
          iconClass: 'text-slate-600',
        };
    }
  })();

  const StatusIcon = statusMeta.icon;

  return (
    <aside className="space-y-5 rounded-xl border border-slate-200 bg-white p-5">
      <div>
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-base font-semibold text-slate-900">
            Bộ phân loại Teachable Machine
          </h2>
          <span className="font-mono text-xs text-slate-500">
            {isRealModelActive ? 'Mô hình thật' : 'Mô phỏng'}
          </span>
        </div>
        <p className="mt-1 text-xs text-slate-500">
          Xác suất nhận diện từng lớp thẻ hóa chất theo thời gian thực.
        </p>
      </div>

      {/* Dual-coded state banner */}
      <div
        role="status"
        aria-live="polite"
        className={`rounded-lg border p-3.5 ${statusMeta.boxClass}`}
      >
        <div className="flex items-center gap-2 text-xs font-semibold tracking-wide">
          <StatusIcon className={`h-4 w-4 shrink-0 ${statusMeta.iconClass}`} />
          <span>{statusMeta.badgeText}</span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed opacity-90">
          {evaluation.summaryText}
        </p>

        {/* Suggested partner buttons if 1 card selected */}
        {evaluation.status === 'WAITING_PARTNER' && evaluation.possiblePartners.length > 0 && (
          <div className="mt-3 border-t border-sky-200/70 pt-2.5">
            <p className="text-[11px] font-medium text-sky-900">
              Gợi ý thẻ ghép cặp phù hợp:
            </p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {evaluation.possiblePartners.map((r) => {
                const partnerId = r.requiredCardIds.find(
                  (id) => !evaluation.detectedCardIds.includes(id),
                );
                if (!partnerId) return null;
                const cardInfo = CHEMICAL_CARDS.find((c) => c.id === partnerId);
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => onAddPartnerCard(partnerId)}
                    className="rounded-md border border-sky-300 bg-white px-2.5 py-1 text-xs font-medium text-sky-800 whitespace-nowrap transition-colors hover:bg-sky-100"
                  >
                    + Thêm {cardInfo?.symbol ?? partnerId}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Threshold Slider */}
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
        <div className="flex items-center justify-between text-xs font-medium text-slate-700">
          <label htmlFor="threshold-slider">Ngưỡng tin cậy kích hoạt</label>
          <span className="font-mono tabular-nums font-semibold text-sky-700">
            ≥ {thresholdPct}%
          </span>
        </div>
        <input
          id="threshold-slider"
          type="range"
          min={60}
          max={95}
          step={5}
          value={thresholdPct}
          onChange={(e) => onChangeThreshold(Number(e.target.value))}
          className="mt-2 w-full accent-sky-600 cursor-pointer"
        />
        <div className="mt-1 flex justify-between font-mono text-[11px] tabular-nums text-slate-400">
          <span>60%</span>
          <span>75%</span>
          <span>85%</span>
          <span>95%</span>
        </div>
      </div>

      {/* Prediction Bars */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between text-xs font-medium text-slate-600">
          <span>Lớp (Class)</span>
          <span>Độ tin cậy</span>
        </div>
        {topPredictions.map((pred) => {
          const pct = Math.round(pred.probability * 100);
          const passesThreshold = pct >= thresholdPct && pred.cardId !== 'BG';
          const barColor =
            pred.cardId === 'BG'
              ? 'bg-slate-400'
              : passesThreshold
                ? 'bg-sky-600'
                : 'bg-slate-300';

          return (
            <div key={pred.className} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span
                  className={`truncate font-medium ${
                    passesThreshold ? 'text-slate-900' : 'text-slate-600'
                  }`}
                >
                  {pred.label}
                </span>
                <span
                  className={`font-mono tabular-nums ${
                    passesThreshold ? 'font-semibold text-sky-700' : 'text-slate-500'
                  }`}
                >
                  {(pred.probability * 100).toFixed(1)}%
                </span>
              </div>
              <div className="relative h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full transition-all duration-200 ${barColor}`}
                  style={{ width: `${Math.max(2, pct)}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
