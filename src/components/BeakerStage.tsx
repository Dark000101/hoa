import { Play, Pause, RotateCcw, Flame, Droplets, Sparkles } from 'lucide-react';
import { type ChemicalReaction } from '../chem/reactions';
import { calculateReactionRateFactor, type TriggerStatus } from '../chem/engine';

interface BeakerStageProps {
  reaction: ChemicalReaction | null;
  status: TriggerStatus;
  activeCardIds: string[];
  isPlaying: boolean;
  temperatureC: number;
  onTogglePlay: () => void;
  onReset: () => void;
  onChangeTemperature: (temp: number) => void;
}

const BUBBLE_POSITIONS = [
  { left: '28%', delay: '0s', size: 8 },
  { left: '42%', delay: '0.45s', size: 11 },
  { left: '54%', delay: '0.9s', size: 7 },
  { left: '66%', delay: '0.25s', size: 10 },
  { left: '36%', delay: '1.2s', size: 6 },
  { left: '59%', delay: '1.5s', size: 9 },
];

export function BeakerStage({
  reaction,
  status,
  activeCardIds,
  isPlaying,
  temperatureC,
  onTogglePlay,
  onReset,
  onChangeTemperature,
}: BeakerStageProps) {
  const isReacting = status === 'REACTING' && reaction !== null;
  const rateFactor = calculateReactionRateFactor(temperatureC);
  const bubbleDuration = `${(2.4 / rateFactor).toFixed(2)}s`;

  const liquidColor = isReacting
    ? reaction.visuals.finalLiquidHex
    : reaction
      ? reaction.visuals.initialLiquidHex
      : activeCardIds.length > 0
        ? '#E0F2FE'
        : '#F1F5F9';

  return (
    <div
      data-testid="beaker-stage"
      data-reaction-state={status}
      className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <h2 className="font-display text-lg font-semibold text-slate-900">
            Buồng phản ứng mô phỏng
          </h2>
          <p className="text-xs text-slate-500">
            {isReacting && reaction
              ? `Đang mô phỏng: ${reaction.title}`
              : activeCardIds.length === 1
                ? `Đã nạp ${activeCardIds[0]} · Chọn thêm 1 thẻ hóa chất tương thích`
                : 'Chọn 2 thẻ hóa chất ở trên hoặc nạp mô hình Teachable Machine'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onTogglePlay}
            disabled={!isReacting}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{isPlaying ? 'Tạm dừng' : 'Tiếp tục'}</span>
          </button>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Đặt lại</span>
          </button>
        </div>
      </div>

      {/* Interactive Beaker Visualization */}
      <div className="relative my-5 flex min-h-[260px] flex-col items-center justify-center rounded-lg border border-slate-100 bg-slate-50/70 px-4 py-6">
        {/* Active specimen badges above beaker */}
        <div className="mb-3 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-600">
          {activeCardIds.length === 0 ? (
            <span>Cốc thí nghiệm trống (250 mL)</span>
          ) : (
            <span>
              Chất đang có trong cốc:{' '}
              <strong className="font-mono font-semibold text-slate-900">
                {activeCardIds.join(' + ')}
              </strong>
            </span>
          )}
        </div>

        <div className="relative flex items-center justify-center">
          {/* Exothermic glow behind beaker */}
          {isReacting && reaction?.visuals.hasExothermicGlow && isPlaying && (
            <div
              aria-hidden="true"
              className="animate-shimmer pointer-events-none absolute -bottom-2 h-24 w-44 rounded-full bg-amber-300/35 blur-xl"
            />
          )}

          {/* SVG Borosilicate Beaker */}
          <svg
            viewBox="0 0 220 220"
            className="h-52 w-52 overflow-visible"
            role="img"
            aria-label={
              isReacting && reaction
                ? `Cốc thủy tinh đang xảy ra phản ứng ${reaction.title}`
                : 'Cốc thủy tinh thí nghiệm 250 ml'
            }
          >
            <defs>
              <clipPath id="beaker-interior">
                <path d="M52 46 L52 178 Q52 192 66 192 L154 192 Q168 192 168 178 L168 46 Z" />
              </clipPath>
            </defs>

            {/* Liquid body */}
            <g clipPath="url(#beaker-interior)">
              <rect
                x="48"
                y={activeCardIds.length > 0 || isReacting ? '92' : '188'}
                width="124"
                height="110"
                fill={liquidColor}
                style={{ transition: 'fill 700ms ease, y 500ms ease' }}
              />
              {/* Liquid meniscus highlight */}
              {(activeCardIds.length > 0 || isReacting) && (
                <ellipse
                  cx="110"
                  cy="92"
                  rx="58"
                  ry="4"
                  fill="#FFFFFF"
                  fillOpacity="0.4"
                />
              )}

              {/* Solid metal rod for Fe or Cu reactions */}
              {(activeCardIds.includes('Fe') || activeCardIds.includes('Cu')) && (
                <g>
                  <rect
                    x="105"
                    y="62"
                    width="10"
                    height="120"
                    rx="3"
                    transform="rotate(-14 110 120)"
                    fill={activeCardIds.includes('Cu') ? '#B45309' : '#64748B'}
                    stroke={activeCardIds.includes('Cu') ? '#78350F' : '#334155'}
                    strokeWidth="1.5"
                  />
                  {isReacting && reaction?.visuals.solidDepositedOnMetal && (
                    <rect
                      x="104"
                      y="102"
                      width="12"
                      height="76"
                      rx="3"
                      transform="rotate(-14 110 120)"
                      fill={activeCardIds.includes('Cu') ? '#E2E8F0' : '#B45309'}
                      fillOpacity="0.9"
                    />
                  )}
                </g>
              )}

              {/* Zinc granule */}
              {activeCardIds.includes('Zn') && (
                <g>
                  <polygon
                    points="96,178 106,164 120,168 124,182 104,186"
                    fill="#94A3B8"
                    stroke="#475569"
                    strokeWidth="1.5"
                  />
                  {isReacting && reaction?.visuals.solidDepositedOnMetal && (
                    <polygon
                      points="96,178 106,164 120,168 124,182 104,186"
                      fill="#B45309"
                      fillOpacity="0.82"
                    />
                  )}
                </g>
              )}

              {/* Limestone CaCO3 solid */}
              {activeCardIds.includes('CaCO3') && (
                <polygon
                  points="92,184 100,166 118,164 128,178 114,188"
                  fill="#F8FAFC"
                  stroke="#94A3B8"
                  strokeWidth="1.5"
                />
              )}

              {/* Sodium piece reacting at surface */}
              {activeCardIds.includes('Na') && (
                <circle
                  cx="110"
                  cy={isReacting ? '92' : '150'}
                  r={isReacting ? '7' : '9'}
                  fill={isReacting ? '#F59E0B' : '#CBD5E1'}
                  stroke="#475569"
                  strokeWidth="1.5"
                />
              )}

              {/* Silver mirror inner wall coating for Tollens reaction */}
              {isReacting && reaction?.visuals.silverMirror && (
                <g>
                  <path
                    d="M54 96 L54 176 Q54 190 68 190 L152 190 Q166 190 166 176 L166 96"
                    fill="none"
                    stroke="#94A3B8"
                    strokeWidth="6"
                    strokeOpacity="0.8"
                  />
                  <path
                    d="M58 100 L58 174"
                    stroke="#F8FAFC"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </g>
              )}

              {/* Polymer granules / solid polymer */}
              {isReacting && reaction?.visuals.polymerBeads && (
                <g className={isPlaying ? 'animate-precipitate' : ''}>
                  <circle cx="82" cy="176" r="7" fill={reaction.visuals.polymerHex ?? '#E2E8F0'} stroke="#64748B" strokeWidth="1.2" />
                  <circle cx="99" cy="180" r="8" fill={reaction.visuals.polymerHex ?? '#E2E8F0'} stroke="#64748B" strokeWidth="1.2" />
                  <circle cx="116" cy="175" r="7.5" fill={reaction.visuals.polymerHex ?? '#E2E8F0'} stroke="#64748B" strokeWidth="1.2" />
                  <circle cx="134" cy="180" r="7" fill={reaction.visuals.polymerHex ?? '#E2E8F0'} stroke="#64748B" strokeWidth="1.2" />
                  <circle cx="107" cy="166" r="6" fill={reaction.visuals.polymerHex ?? '#E2E8F0'} stroke="#64748B" strokeWidth="1.2" />
                </g>
              )}

              {/* Precipitate layer */}
              {isReacting && reaction?.visuals.hasPrecipitate && (
                <g className={isPlaying ? 'animate-precipitate' : ''}>
                  <path
                    d="M54 176 Q85 166 110 174 Q140 182 166 174 L166 192 L54 192 Z"
                    fill={reaction.visuals.precipitateHex ?? '#FFFFFF'}
                    stroke="#CBD5E1"
                    strokeWidth="1"
                  />
                  <circle cx="84" cy="168" r="2.5" fill={reaction.visuals.precipitateHex ?? '#FFF'} />
                  <circle cx="128" cy="165" r="2" fill={reaction.visuals.precipitateHex ?? '#FFF'} />
                  <circle cx="106" cy="162" r="2.5" fill={reaction.visuals.precipitateHex ?? '#FFF'} />
                </g>
              )}
            </g>

            {/* Beaker Glass Outline */}
            <path
              d="M44 40 L52 46 L52 178 Q52 192 66 192 L154 192 Q168 192 168 178 L168 46 L174 40"
              fill="none"
              stroke="#334155"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Volume graduation lines */}
            {[
              { y: 162, label: '50' },
              { y: 136, label: '100' },
              { y: 110, label: '150' },
              { y: 84, label: '200' },
            ].map((tick) => (
              <g key={tick.label}>
                <line
                  x1="62"
                  y1={tick.y}
                  x2="76"
                  y2={tick.y}
                  stroke="#64748B"
                  strokeWidth="1.2"
                />
                <text
                  x="81"
                  y={tick.y + 3}
                  fontSize="9"
                  fill="#64748B"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {tick.label}
                </text>
              </g>
            ))}
            <text
              x="130"
              y="182"
              fontSize="9"
              fill="#64748B"
              fontFamily="IBM Plex Mono, monospace"
            >
              250 mL
            </text>
          </svg>

          {/* Animated Gas Bubbles Overlay */}
          {isReacting && reaction?.visuals.hasGasBubbles && isPlaying && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              {BUBBLE_POSITIONS.map((b, idx) => (
                <span
                  key={idx}
                  className="animate-bubble absolute bottom-10 rounded-full border border-sky-400/80 bg-white/85"
                  style={{
                    left: b.left,
                    width: `${b.size}px`,
                    height: `${b.size}px`,
                    animationDelay: b.delay,
                    ['--bubble-duration' as string]: bubbleDuration,
                  }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Phenomenon callout strip inside stage */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-700">
          {isReacting && reaction ? (
            <>
              {reaction.visuals.hasGasBubbles && (
                <span className="inline-flex items-center gap-1 text-sky-700">
                  <Droplets className="h-3.5 w-3.5" />
                  <span>Thoát khí {reaction.visuals.gasFormula}</span>
                </span>
              )}
              {reaction.visuals.hasPrecipitate && (
                <span className="inline-flex items-center gap-1 text-amber-800">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{reaction.visuals.precipitateLabel}</span>
                </span>
              )}
              {reaction.visuals.polymerBeads && (
                <span className="inline-flex items-center gap-1 text-indigo-700">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{reaction.visuals.polymerLabel}</span>
                </span>
              )}
              {reaction.visuals.hasExothermicGlow && (
                <span className="inline-flex items-center gap-1 text-rose-700">
                  <Flame className="h-3.5 w-3.5" />
                  <span>Đun nóng / Tỏa nhiệt</span>
                </span>
              )}
            </>
          ) : (
            <span className="text-slate-500">
              {status === 'NO_REACTION'
                ? 'Không có phản ứng hóa học xảy ra giữa hai chất đã chọn.'
                : 'Sẵn sàng quan sát hiện tượng khi đủ 2 thẻ đạt ngưỡng.'}
            </span>
          )}
        </div>
      </div>

      {/* Temperature / Reaction Rate Control */}
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
        <div className="flex items-center justify-between text-xs font-medium text-slate-700">
          <label htmlFor="temp-slider">Nhiệt độ dung dịch</label>
          <span className="font-mono tabular-nums text-slate-900">
            {temperatureC} °C · Tốc độ phản ứng ×{rateFactor.toFixed(2)}
          </span>
        </div>
        <input
          id="temp-slider"
          type="range"
          min={10}
          max={90}
          step={5}
          value={temperatureC}
          onChange={(e) => onChangeTemperature(Number(e.target.value))}
          className="mt-2 w-full accent-sky-600 cursor-pointer"
        />
        <div className="mt-1 flex justify-between font-mono text-[11px] tabular-nums text-slate-400">
          <span>10 °C</span>
          <span>30 °C</span>
          <span>50 °C</span>
          <span>70 °C</span>
          <span>90 °C</span>
        </div>
      </div>
    </div>
  );
}
