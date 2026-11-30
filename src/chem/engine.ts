import { CHEMICAL_CARDS, CHEMICAL_REACTIONS, type ChemicalReaction } from './reactions';

export interface PredictionScore {
  className: string;
  cardId: string;
  label: string;
  probability: number;
}

export type TriggerStatus = 'IDLE' | 'WAITING_PARTNER' | 'CONFIRMING' | 'REACTING' | 'NO_REACTION';

export interface ReactionEvaluation {
  status: TriggerStatus;
  matchedReaction: ChemicalReaction | null;
  detectedCardIds: string[];
  possiblePartners: ChemicalReaction[];
  summaryText: string;
}

/**
 * Matches a chemical reaction given a list of selected or detected chemical card IDs.
 * Order-independent: ['H2O', 'Na'] matches ['Na', 'H2O'].
 */
export function matchReactionFromCards(cardIds: string[]): ChemicalReaction | null {
  const uniqueIds = Array.from(new Set(cardIds)).filter(Boolean);
  if (uniqueIds.length < 2) {
    return null;
  }

  for (const reaction of CHEMICAL_REACTIONS) {
    const hasAllRequired = reaction.requiredCardIds.every((req) => uniqueIds.includes(req));
    if (hasAllRequired) {
      return reaction;
    }
  }
  return null;
}

/**
 * Finds reactions that could be completed when only 1 card is currently detected.
 */
export function findPossibleReactionsForCard(cardId: string): ChemicalReaction[] {
  return CHEMICAL_REACTIONS.filter((r) => r.requiredCardIds.includes(cardId));
}

/**
 * Generates deterministic Teachable Machine-style prediction probabilities
 * for the virtual specimen card simulator.
 */
export function computeSimulatedPredictions(activeCardIds: string[]): PredictionScore[] {
  const activeSet = new Set(activeCardIds);
  const count = activeSet.size;

  const cardScores: PredictionScore[] = CHEMICAL_CARDS.map((card, idx) => {
    let probability: number;
    if (count === 0) {
      probability = 0.015 + ((idx % 3) * 0.005);
    } else if (activeSet.has(card.id)) {
      probability = count === 1 ? 0.942 : 0.918 - (idx % 2) * 0.014;
    } else {
      probability = 0.008 + ((idx % 4) * 0.004);
    }
    return {
      className: card.tmClassName,
      cardId: card.id,
      label: `${card.symbol} (${card.name})`,
      probability: Number(probability.toFixed(3)),
    };
  });

  const bgProb = count === 0 ? 0.962 : 0.012;
  const allScores: PredictionScore[] = [
    ...cardScores,
    {
      className: 'Nen_trong',
      cardId: 'BG',
      label: 'Nền trống (Background)',
      probability: bgProb,
    },
  ];

  return allScores.sort((a, b) => b.probability - a.probability);
}

/**
 * Evaluates live or simulated predictions against a confidence threshold (0-100)
 * and stability hold count to determine the reaction state.
 */
export function evaluatePredictions(
  predictions: PredictionScore[],
  thresholdPct: number,
  stabilityProgress: number,
  requiredHoldSteps = 3,
): ReactionEvaluation {
  const threshold = Math.min(0.99, Math.max(0.5, thresholdPct / 100));
  const detectedCards = predictions
    .filter((p) => p.cardId !== 'BG' && p.probability >= threshold)
    .map((p) => p.cardId);

  if (detectedCards.length === 0) {
    return {
      status: 'IDLE',
      matchedReaction: null,
      detectedCardIds: [],
      possiblePartners: [],
      summaryText: 'Chưa phát hiện thẻ hóa chất đạt ngưỡng tin cậy.',
    };
  }

  if (detectedCards.length === 1) {
    const partners = findPossibleReactionsForCard(detectedCards[0]);
    return {
      status: 'WAITING_PARTNER',
      matchedReaction: null,
      detectedCardIds: detectedCards,
      possiblePartners: partners,
      summaryText: `Đã nhận diện ${detectedCards[0]}. Cần thêm 1 chất tham gia phù hợp.`,
    };
  }

  const matched = matchReactionFromCards(detectedCards);
  if (!matched) {
    return {
      status: 'NO_REACTION',
      matchedReaction: null,
      detectedCardIds: detectedCards,
      possiblePartners: [],
      summaryText: `Cặp chất ${detectedCards.slice(0, 2).join(' + ')} không tạo phản ứng trong điều kiện thường.`,
    };
  }

  if (stabilityProgress < requiredHoldSteps) {
    return {
      status: 'CONFIRMING',
      matchedReaction: matched,
      detectedCardIds: detectedCards,
      possiblePartners: [],
      summaryText: `Đang ổn định khung hình (${stabilityProgress}/${requiredHoldSteps}) trước khi kích hoạt...`,
    };
  }

  return {
    status: 'REACTING',
    matchedReaction: matched,
    detectedCardIds: detectedCards,
    possiblePartners: [],
    summaryText: `Đã kích hoạt phản ứng: ${matched.equation}`,
  };
}

/**
 * Calculates reaction speed multiplier based on temperature (10°C to 90°C).
 */
export function calculateReactionRateFactor(temperatureC: number): number {
  const clamped = Math.min(90, Math.max(10, temperatureC));
  const factor = 0.6 + ((clamped - 10) / 80) * 1.8;
  return Number(factor.toFixed(2));
}

export interface UrlValidationResult {
  valid: boolean;
  normalizedBaseUrl: string | null;
  error: string | null;
}

/**
 * Validates and normalizes a Google Teachable Machine model URL.
 */
export function validateTeachableMachineUrl(rawUrl: string): UrlValidationResult {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return {
      valid: false,
      normalizedBaseUrl: null,
      error: 'Vui lòng nhập đường dẫn mô hình Teachable Machine.',
    };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return {
      valid: false,
      normalizedBaseUrl: null,
      error: 'Đường dẫn không hợp lệ. Ví dụ đúng: https://teachablemachine.withgoogle.com/models/abc123/',
    };
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return {
      valid: false,
      normalizedBaseUrl: null,
      error: 'Đường dẫn phải bắt đầu bằng https://',
    };
  }

  let cleanPath = parsed.href;
  if (cleanPath.endsWith('model.json')) {
    cleanPath = cleanPath.slice(0, -'model.json'.length);
  }
  if (!cleanPath.endsWith('/')) {
    cleanPath += '/';
  }

  return {
    valid: true,
    normalizedBaseUrl: cleanPath,
    error: null,
  };
}

export type CodeTarget = 'javascript' | 'p5js' | 'scratch';

/**
 * Generates practical integration code snippets for a chosen chemical reaction.
 */
export function generateReactionSnippet(reactionId: string, target: CodeTarget): string {
  const reaction =
    CHEMICAL_REACTIONS.find((r) => r.id === reactionId) ?? CHEMICAL_REACTIONS[0];
  const [cardA, cardB] = reaction.requiredCardIds;
  const cardObjA = CHEMICAL_CARDS.find((c) => c.id === cardA);
  const cardObjB = CHEMICAL_CARDS.find((c) => c.id === cardB);
  const classA = cardObjA?.tmClassName ?? `The_${cardA}`;
  const classB = cardObjB?.tmClassName ?? `The_${cardB}`;

  if (target === 'javascript') {
    return `// Kết nối Teachable Machine Image Model để kích hoạt phản ứng: ${reaction.title}
const MODEL_URL = "https://teachablemachine.withgoogle.com/models/MA_MO_HINH_CUA_BAN/";
let model, stableFrames = 0;

async function initChemistryAI() {
  model = await tmImage.load(MODEL_URL + "model.json", MODEL_URL + "metadata.json");
  loopPredict();
}

async function predictFrame(webcamCanvas) {
  const predictions = await model.predict(webcamCanvas);
  const foundA = predictions.some(p => p.className === "${classA}" && p.probability >= 0.85);
  const foundB = predictions.some(p => p.className === "${classB}" && p.probability >= 0.85);

  if (foundA && foundB) {
    stableFrames++;
    if (stableFrames >= 8) {
      triggerReaction("${reaction.equation}", "${reaction.phenomenon}");
    }
  } else {
    stableFrames = 0;
  }
}`;
  }

  if (target === 'p5js') {
    return `// Dự án p5.js + ml5.js nhận diện thẻ hóa chất qua Webcam
let classifier, video;
let detectedLabel = "";

function preload() {
  classifier = ml5.imageClassifier("https://teachablemachine.withgoogle.com/models/MA_MO_HINH/model.json");
}

function setup() {
  createCanvas(640, 480);
  video = createCapture(VIDEO);
  video.hide();
  classifier.classifyStart(video, gotResult);
}

function gotResult(results) {
  if (results[0].confidence >= 0.85) {
    detectedLabel = results[0].label;
  }
}

function draw() {
  image(video, 0, 0);
  if (detectedLabel === "${classA}" || detectedLabel === "${classB}") {
    // Vẽ hiệu ứng phản ứng: ${reaction.equation}
    fill(2, 132, 199);
    textSize(20);
    text("${reaction.equation}", 24, 42);
  }
}`;
  }

  return `// Mã giả lập khối lệnh cho Scratch (Machine Learning for Kids / PictoBlox / Stretch3)
1. Mở rộng tiện ích [Teachable Machine] và dán URL mô hình của bạn.
2. Đặt biến [Độ ổn định] = 0
3. Lặp mãi mãi:
   - Nếu <(Độ tin cậy của "${classA}") > 85%> và <(Độ tin cậy của "${classB}") > 85%> thì:
       Thay đổi [Độ ổn định] một lượng 1
       Nếu <[Độ ổn định] > 8> thì:
           Đổi trang phục Cốc thí nghiệm sang [Phan_Ung_${reaction.id}]
           Nói ["${reaction.equation}"] trong 4 giây
   - Ngược lại:
       Đặt [Độ ổn định] thành 0`;
}

/**
 * Generates a complete, self-contained HTML file that runs Teachable Machine
 * in the browser and triggers the chosen chemical reaction.
 */
export function generateStandaloneHtml(reactionId: string): string {
  const reaction =
    CHEMICAL_REACTIONS.find((r) => r.id === reactionId) ?? CHEMICAL_REACTIONS[0];
  const [cardA, cardB] = reaction.requiredCardIds;
  const cardObjA = CHEMICAL_CARDS.find((c) => c.id === cardA);
  const cardObjB = CHEMICAL_CARDS.find((c) => c.id === cardB);
  const classA = cardObjA?.tmClassName ?? `The_${cardA}`;
  const classB = cardObjB?.tmClassName ?? `The_${cardB}`;

  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${reaction.title} — Teachable Machine</title>
  <script src="https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.17.0/dist/tf.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/@teachablemachine/image@0.8.5/dist/teachablemachine-image.min.js"></script>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 760px; margin: 32px auto; padding: 0 16px; background: #f8fafc; color: #0f172a; }
    .card { background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; margin-bottom: 16px; }
    input { width: 100%; padding: 10px; border: 1px solid #cbd5e1; border-radius: 8px; margin: 8px 0 12px; box-sizing: border-box; }
    button { background: #0284c7; color: #fff; border: none; padding: 10px 18px; border-radius: 8px; font-weight: 600; cursor: pointer; }
    .equation { font-family: monospace; font-size: 18px; font-weight: 700; padding: 12px; background: #f1f5f9; border-radius: 8px; }
    #result { display: none; border-color: #059669; background: #ecfdf5; }
  </style>
</head>
<body>
  <div class="card">
    <h2>Phản ứng: ${reaction.title}</h2>
    <p>Cần 2 lớp trong Teachable Machine: <strong>${classA}</strong> và <strong>${classB}</strong></p>
    <label for="modelUrl">Dán URL mô hình Teachable Machine (hoặc đường dẫn ./my_model/):</label>
    <input id="modelUrl" value="https://teachablemachine.withgoogle.com/models/MA_MO_HINH/" />
    <button onclick="startAI()">Bắt đầu Camera</button>
    <div id="webcam-container" style="margin-top: 14px;"></div>
    <div id="label-container" style="margin-top: 10px; font-family: monospace;"></div>
  </div>

  <div id="result" class="card">
    <h3>Đã kích hoạt phản ứng!</h3>
    <div class="equation">${reaction.equation}</div>
    <p>${reaction.phenomenon}</p>
  </div>

  <script>
    let model, webcam, stableFrames = 0;
    async function startAI() {
      let base = document.getElementById("modelUrl").value.trim();
      if (!base.endsWith("/")) base += "/";
      model = await tmImage.load(base + "model.json", base + "metadata.json");
      webcam = new tmImage.Webcam(320, 240, true);
      await webcam.setup();
      await webcam.play();
      document.getElementById("webcam-container").innerHTML = "";
      document.getElementById("webcam-container").appendChild(webcam.canvas);
      window.requestAnimationFrame(loop);
    }
    async function loop() {
      webcam.update();
      const preds = await model.predict(webcam.canvas);
      document.getElementById("label-container").innerHTML = preds
        .map(p => p.className + ": " + (p.probability * 100).toFixed(1) + "%")
        .join("<br>");
      const hasA = preds.some(p => p.className === "${classA}" && p.probability >= 0.85);
      const hasB = preds.some(p => p.className === "${classB}" && p.probability >= 0.85);
      if (hasA && hasB) {
        stableFrames++;
        if (stableFrames >= 8) document.getElementById("result").style.display = "block";
      } else {
        stableFrames = 0;
      }
      window.requestAnimationFrame(loop);
    }
  </script>
</body>
</html>`;
}
