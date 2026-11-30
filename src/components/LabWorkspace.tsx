import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ShieldAlert, SlidersHorizontal } from 'lucide-react';
import { CHEMICAL_CARDS, CHEMICAL_REACTIONS, type CardGroupKey } from '../chem/reactions';
import {
  computeSimulatedPredictions,
  evaluatePredictions,
  type PredictionScore,
} from '../chem/engine';
import { BeakerStage } from './BeakerStage';
import { ConfidenceMonitor } from './ConfidenceMonitor';
import { TeachableMachineConnector } from './TeachableMachineConnector';

interface LabWorkspaceProps {
  selectedCardIds: string[];
  onChangeSelectedCards: (ids: string[]) => void;
  onOpenGuide: () => void;
  initialStability?: number;
}

type InputSourceMode = 'simulated' | 'real-tm';
type CardTrayTab = CardGroupKey | 'all';

const TRAY_TABS: { id: CardTrayTab; label: string }[] = [
  { id: 'ch1-2', label: 'Hóa 12 · Ch.1–2' },
  { id: 'ch3-4', label: 'Hóa 12 · Ch.3–4' },
  { id: 'inorganic', label: 'Vô cơ cơ bản' },
  { id: 'all', label: 'Tất cả (30)' },
];

export function LabWorkspace({
  selectedCardIds,
  onChangeSelectedCards,
  onOpenGuide,
  initialStability = 0,
}: LabWorkspaceProps) {
  const [inputMode, setInputMode] = useState<InputSourceMode>('simulated');
  const [trayTab, setTrayTab] = useState<CardTrayTab>('ch1-2');
  const [thresholdPct, setThresholdPct] = useState<number>(85);
  const [temperatureC, setTemperatureC] = useState<number>(25);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [stabilityProgress, setStabilityProgress] = useState<number>(initialStability);
  const [livePredictions, setLivePredictions] = useState<PredictionScore[] | null>(null);

  const simulatedPredictions = useMemo(
    () => computeSimulatedPredictions(selectedCardIds),
    [selectedCardIds],
  );

  const activePredictions =
    inputMode === 'real-tm' && livePredictions ? livePredictions : simulatedPredictions;

  // Automatically align card tray tab if selected cards belong cleanly to another group
  useEffect(() => {
    if (selectedCardIds.length === 0 || trayTab === 'all') return;
    const allVisible = selectedCardIds.every((id) => {
      const card = CHEMICAL_CARDS.find((c) => c.id === id);
      return card?.groups.includes(trayTab);
    });
    if (!allVisible) {
      const matchGroup = (['ch1-2', 'ch3-4', 'inorganic'] as CardGroupKey[]).find((g) =>
        selectedCardIds.every((id) => CHEMICAL_CARDS.find((c) => c.id === id)?.groups.includes(g)),
      );
      setTrayTab(matchGroup ?? 'all');
    }
  }, [selectedCardIds, trayTab]);

  // Progress frame stability smoothly once 2 cards pass threshold
  useEffect(() => {
    const threshold = thresholdPct / 100;
    const passing = activePredictions.filter(
      (p) => p.cardId !== 'BG' && p.probability >= threshold,
    );

    if (passing.length < 2) {
      setStabilityProgress(0);
      return;
    }

    if (stabilityProgress >= 3) return;

    const timer = window.setTimeout(() => {
      setStabilityProgress((prev) => Math.min(3, prev + 1));
    }, 180);
    return () => window.clearTimeout(timer);
  }, [activePredictions, thresholdPct, stabilityProgress]);

  const evaluation = useMemo(
    () => evaluatePredictions(activePredictions, thresholdPct, stabilityProgress, 3),
    [activePredictions, thresholdPct, stabilityProgress],
  );

  const displayCardIds =
    inputMode === 'real-tm' && livePredictions
      ? evaluation.detectedCardIds
      : selectedCardIds;

  const visibleTrayCards = useMemo(() => {
    if (trayTab === 'all') return CHEMICAL_CARDS;
    return CHEMICAL_CARDS.filter((c) => c.groups.includes(trayTab));
  }, [trayTab]);

  const handleToggleCard = (cardId: string) => {
    setStabilityProgress(0);
    if (selectedCardIds.includes(cardId)) {
      onChangeSelectedCards(selectedCardIds.filter((id) => id !== cardId));
      return;
    }
    if (selectedCardIds.length >= 2) {
      onChangeSelectedCards([selectedCardIds[1], cardId]);
    } else {
      onChangeSelectedCards([...selectedCardIds, cardId]);
    }
  };

  const handleLoadPreset = (requiredIds: string[]) => {
    setInputMode('simulated');
    onChangeSelectedCards(requiredIds);
    setStabilityProgress(3);
    setIsPlaying(true);
  };

  const handleReset = () => {
    onChangeSelectedCards([]);
    setStabilityProgress(0);
    setLivePredictions(null);
    setIsPlaying(true);
  };

  const matched = evaluation.matchedReaction;

  return (
    <section aria-labelledby="lab-heading" className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6">
      {/* Compact Workspace Header */}
      <div className="mb-5 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <h1
            id="lab-heading"
            className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance]"
          >
            Phòng thí nghiệm Hóa học bằng Teachable Machine
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            Mô phỏng cách webcam nhận diện 2 thẻ hóa chất qua ngưỡng tin cậy để kích hoạt phương trình và hiện tượng phản ứng.
          </p>
        </div>

        {/* Input Source Segmented Control */}
        <div
          role="group"
          aria-label="Chế độ đầu vào nhận diện"
          className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1 self-start md:self-auto"
        >
          <button
            type="button"
            onClick={() => setInputMode('simulated')}
            aria-pressed={inputMode === 'simulated'}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
              inputMode === 'simulated'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Mô phỏng Thẻ Hóa Chất
          </button>
          <button
            type="button"
            onClick={() => setInputMode('real-tm')}
            aria-pressed={inputMode === 'real-tm'}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
              inputMode === 'real-tm'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Kết nối Teachable Machine thật
          </button>
        </div>
      </div>

      {/* Two-Zone Sandbox Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left / Main Stage (65%) */}
        <div className="space-y-5 lg:col-span-8">
          {inputMode === 'simulated' ? (
            <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
                <div>
                  <h2 className="font-display text-base font-semibold text-slate-900">
                    Khay thẻ mẫu đặt trước Camera (chọn tối đa 2 thẻ)
                  </h2>
                  <p className="text-xs text-slate-500">
                    Chọn nhóm chuyên đề Hóa 12 (Chương 1–4) hoặc Vô cơ cơ bản.
                  </p>
                </div>

                {/* Card Group Filter Tabs */}
                <div
                  role="group"
                  aria-label="Lọc nhóm thẻ hóa chất"
                  className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-slate-100 p-0.5"
                >
                  {TRAY_TABS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setTrayTab(tab.id)}
                      aria-pressed={trayTab === tab.id}
                      className={`rounded-md px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap transition-colors ${
                        trayTab === tab.id
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Preset Bar */}
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                <span className="text-xs text-slate-500 mr-1">Thử nhanh Hóa 12:</span>
                {['este-naoh', 'glucozo-trangbac', 'anilin-br2', 'protein-cuoh2', 'etilen-pe']
                  .map((id) => CHEMICAL_REACTIONS.find((r) => r.id === id))
                  .filter((r): r is NonNullable<typeof r> => Boolean(r))
                  .map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleLoadPreset(preset.requiredCardIds)}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 whitespace-nowrap transition-colors hover:border-sky-300 hover:bg-sky-50 hover:text-sky-800"
                    >
                      {preset.requiredCardIds.join(' + ')}
                    </button>
                  ))}
              </div>

              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {visibleTrayCards.map((card) => {
                  const isSelected = selectedCardIds.includes(card.id);
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => handleToggleCard(card.id)}
                      aria-pressed={isSelected}
                      aria-label={`Chọn thẻ ${card.name} (${card.symbol})`}
                      className={`flex items-center gap-2.5 rounded-lg border px-3 py-2 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                        isSelected
                          ? 'border-sky-600 bg-sky-50 text-sky-950 ring-1 ring-sky-600'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <span
                        className="flex h-8 min-w-[66px] shrink-0 items-center justify-center rounded-md px-2 font-mono text-[11px] font-bold text-white whitespace-nowrap"
                        style={{ backgroundColor: card.cardAccentHex }}
                      >
                        {card.symbol}
                      </span>
                      <span className="text-xs font-medium leading-tight">
                        {card.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <TeachableMachineConnector
              onLivePredictions={(scores) => {
                setLivePredictions(scores);
                if (!scores) setStabilityProgress(0);
              }}
            />
          )}

          {/* Animated Beaker Visualization */}
          <BeakerStage
            reaction={matched}
            status={evaluation.status}
            activeCardIds={displayCardIds}
            isPlaying={isPlaying}
            temperatureC={temperatureC}
            onTogglePlay={() => setIsPlaying((p) => !p)}
            onReset={handleReset}
            onChangeTemperature={setTemperatureC}
          />

          {/* Balanced Equation & Scientific Explanation Card */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            {matched && evaluation.status === 'REACTING' ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-3">
                  <h3 className="font-display text-lg font-semibold text-slate-900">
                    {matched.title}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="capitalize">{matched.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{matched.gradeLevel}</span>
                  </div>
                </div>

                <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 font-mono text-base font-semibold text-slate-900 sm:text-lg">
                  {matched.equation}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <h4 className="text-xs font-semibold text-slate-900">
                      Hiện tượng quan sát
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {matched.phenomenon}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-900">
                      Giải thích bản chất & Huấn luyện AI
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {matched.explanation}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                  <div>
                    <strong className="font-semibold">Lưu ý an toàn & Thu mẫu: </strong>
                    <span>{matched.safetyNote} </span>
                    <span className="text-amber-800">{matched.tmTrainingCue}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-display text-base font-semibold text-slate-900">
                    Chưa có phương trình phản ứng được kích hoạt
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Hãy chọn một cặp chất tương thích (ví dụ: <strong>Na + H₂O</strong>,{' '}
                    <strong>Fe + CuSO₄</strong>, <strong>NaOH + PP</strong> hoặc{' '}
                    <strong>AgNO₃ + NaCl</strong>) để xem cơ chế Teachable Machine kích hoạt phản ứng.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleLoadPreset(['Fe', 'CuSO4'])}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-50"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5 text-sky-600" />
                  <span>Nạp Fe + CuSO₄</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Control & Concept Deck (35%) */}
        <div className="space-y-4 lg:col-span-4">
          <ConfidenceMonitor
            predictions={activePredictions}
            thresholdPct={thresholdPct}
            onChangeThreshold={setThresholdPct}
            evaluation={evaluation}
            onAddPartnerCard={(partnerId) => {
              setInputMode('simulated');
              setStabilityProgress(0);
              onChangeSelectedCards([...selectedCardIds.slice(0, 1), partnerId]);
            }}
            isRealModelActive={inputMode === 'real-tm' && livePredictions !== null}
          />

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h3 className="font-display text-sm font-semibold text-slate-900">
              Muốn tự tay huấn luyện mô hình này?
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Xem lộ trình 4 bước từ chụp ảnh thẻ hóa chất, đặt lớp Nền trống đến lấy mã JavaScript / Scratch chạy ngay trên lớp học.
            </p>
            <button
              type="button"
              onClick={onOpenGuide}
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-800"
            >
              <span>Mở hướng dẫn 4 bước chi tiết</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
