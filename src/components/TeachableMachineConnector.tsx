import { useEffect, useRef, useState } from 'react';
import { Camera, Upload, Link2, AlertCircle, CheckCircle2, Square, FolderUp } from 'lucide-react';
import { CHEMICAL_CARDS } from '../chem/reactions';
import { validateTeachableMachineUrl, type PredictionScore } from '../chem/engine';

interface TeachableMachineConnectorProps {
  onLivePredictions: (scores: PredictionScore[] | null) => void;
}

interface LoadedTMModel {
  getTotalClasses: () => number;
  predict: (
    input: HTMLVideoElement | HTMLImageElement | HTMLCanvasElement,
  ) => Promise<{ className: string; probability: number }[]>;
}

declare global {
  interface Window {
    tmImage?: {
      load: (modelUrl: string, metadataUrl: string) => Promise<LoadedTMModel>;
      loadFromFiles: (
        model: File,
        weights: File,
        metadata: File,
      ) => Promise<LoadedTMModel>;
    };
  }
}

function loadScriptOnce(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      resolve();
      return;
    }
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Không thể tải thư viện từ ${src}`));
    document.head.appendChild(script);
  });
}

function mapClassNameToCardId(className: string): string {
  const normalized = className.toLowerCase().trim();
  if (normalized.includes('nen') || normalized.includes('background') || normalized.includes('trong')) {
    return 'BG';
  }
  const matched = CHEMICAL_CARDS.find(
    (c) =>
      normalized === c.tmClassName.toLowerCase() ||
      normalized === c.id.toLowerCase() ||
      normalized.includes(c.id.toLowerCase()),
  );
  return matched ? matched.id : className;
}

export function TeachableMachineConnector({ onLivePredictions }: TeachableMachineConnectorProps) {
  const [sourceType, setSourceType] = useState<'url' | 'files'>('url');
  const [modelUrlInput, setModelUrlInput] = useState('');
  const [urlError, setUrlError] = useState<string | null>(null);
  const [filesError, setFilesError] = useState<string | null>(null);
  const [loadState, setLoadState] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const [loadMessage, setLoadMessage] = useState<string>('');
  const [isWebcamRunning, setIsWebcamRunning] = useState(false);
  const [uploadedPreviewUrl, setUploadedPreviewUrl] = useState<string | null>(null);

  const modelRef = useRef<LoadedTMModel | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const timerRef = useRef<number | null>(null);

  const stopWebcam = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setIsWebcamRunning(false);
  };

  useEffect(() => {
    return () => {
      stopWebcam();
    };
  }, []);

  const ensureTmScripts = async () => {
    await loadScriptOnce(
      'https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.17.0/dist/tf.min.js',
    );
    await loadScriptOnce(
      'https://cdn.jsdelivr.net/npm/@teachablemachine/image@0.8.5/dist/teachablemachine-image.min.js',
    );
    if (!window.tmImage) {
      throw new Error('Không khởi tạo được tmImage.');
    }
  };

  const handleLoadModel = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateTeachableMachineUrl(modelUrlInput);
    if (!validation.valid || !validation.normalizedBaseUrl) {
      setUrlError(validation.error);
      return;
    }
    setUrlError(null);
    setLoadState('loading');
    setLoadMessage('Đang tải thư viện TensorFlow.js & mô hình Teachable Machine...');

    try {
      await ensureTmScripts();
      const loaded = await window.tmImage!.load(
        `${validation.normalizedBaseUrl}model.json`,
        `${validation.normalizedBaseUrl}metadata.json`,
      );
      modelRef.current = loaded;
      setLoadState('ready');
      setLoadMessage(
        `Đã nạp mô hình thành công (${loaded.getTotalClasses()} lớp). Hãy bật Webcam hoặc tải ảnh thẻ lên để phân loại.`,
      );
    } catch {
      setLoadState('error');
      setLoadMessage(
        'Không thể tải mô hình từ đường dẫn này (kiểm tra lại URL đã Upload/Share trên Teachable Machine hoặc kết nối mạng). Bạn vẫn có thể dùng chế độ Mô phỏng Thẻ để trải nghiệm.',
      );
      onLivePredictions(null);
    }
  };

  const handleLoadLocalFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = Array.from(e.target.files ?? []);
    if (fileList.length === 0) return;

    const modelFile = fileList.find((f) => f.name.toLowerCase() === 'model.json');
    const metadataFile = fileList.find((f) => f.name.toLowerCase() === 'metadata.json');
    const weightsFile = fileList.find((f) => f.name.toLowerCase().endsWith('.bin'));

    if (!modelFile || !metadataFile || !weightsFile) {
      setFilesError(
        'Vui lòng chọn đủ 3 tệp giải nén từ Teachable Machine: model.json, metadata.json và weights.bin.',
      );
      return;
    }

    setFilesError(null);
    setLoadState('loading');
    setLoadMessage('Đang nạp mô hình từ tệp máy tính...');

    try {
      await ensureTmScripts();
      const loaded = await window.tmImage!.loadFromFiles(modelFile, weightsFile, metadataFile);
      modelRef.current = loaded;
      setLoadState('ready');
      setLoadMessage(
        `Đã nạp mô hình cục bộ thành công (${loaded.getTotalClasses()} lớp). Hãy bật Webcam hoặc tải ảnh thẻ lên để thử nghiệm.`,
      );
    } catch {
      setLoadState('error');
      setLoadMessage(
        'Không thể đọc bộ tệp mô hình đã chọn. Hãy kiểm tra lại 3 tệp giải nén từ Export Model → Download my model.',
      );
      onLivePredictions(null);
    }
  };

  const emitRawPredictions = (raw: { className: string; probability: number }[]) => {
    const mapped: PredictionScore[] = raw
      .map((item) => ({
        className: item.className,
        cardId: mapClassNameToCardId(item.className),
        label: item.className,
        probability: Number(item.probability.toFixed(3)),
      }))
      .sort((a, b) => b.probability - a.probability);
    onLivePredictions(mapped);
  };

  const handleToggleWebcam = async () => {
    if (isWebcamRunning) {
      stopWebcam();
      return;
    }
    if (!modelRef.current) return;

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setIsWebcamRunning(true);
      timerRef.current = window.setInterval(async () => {
        if (videoRef.current && modelRef.current && videoRef.current.readyState >= 2) {
          const preds = await modelRef.current.predict(videoRef.current);
          emitRawPredictions(preds);
        }
      }, 250);
    } catch {
      setLoadState('error');
      setLoadMessage(
        'Trình duyệt chưa cấp quyền Camera hoặc thiết bị không có Webcam. Hãy dùng nút Tải ảnh thẻ để kiểm tra mô hình.',
      );
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !modelRef.current) return;

    stopWebcam();
    const objectUrl = URL.createObjectURL(file);
    setUploadedPreviewUrl(objectUrl);

    const img = new Image();
    img.onload = async () => {
      if (modelRef.current) {
        const preds = await modelRef.current.predict(img);
        emitRawPredictions(preds);
      }
    };
    img.src = objectUrl;
  };

  return (
    <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-base font-semibold text-slate-900">
            Nạp mô hình Teachable Machine của bạn
          </h3>
          <p className="mt-1 text-xs text-slate-600">
            Dùng liên kết Cloud hoặc chọn 3 tệp đã tải về (model.json, metadata.json, weights.bin).
          </p>
        </div>

        <div
          role="group"
          aria-label="Cách nạp mô hình"
          className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5"
        >
          <button
            type="button"
            onClick={() => setSourceType('url')}
            aria-pressed={sourceType === 'url'}
            className={`rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition-colors ${
              sourceType === 'url' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Dán link Cloud
          </button>
          <button
            type="button"
            onClick={() => setSourceType('files')}
            aria-pressed={sourceType === 'files'}
            className={`rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition-colors ${
              sourceType === 'files' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Tệp đã tải về (.json/.bin)
          </button>
        </div>
      </div>

      {sourceType === 'url' ? (
        <form onSubmit={handleLoadModel} noValidate className="space-y-2">
          <label htmlFor="tm-url-input" className="block text-xs font-medium text-slate-700">
            URL mô hình Teachable Machine
          </label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative flex-1">
              <Link2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="tm-url-input"
                type="url"
                value={modelUrlInput}
                onChange={(e) => {
                  setModelUrlInput(e.target.value);
                  if (urlError) setUrlError(null);
                }}
                placeholder="https://teachablemachine.withgoogle.com/models/..."
                className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loadState === 'loading'}
              className="rounded-lg bg-sky-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-sky-700 disabled:opacity-50"
            >
              {loadState === 'loading' ? 'Đang tải...' : 'Tải mô hình'}
            </button>
          </div>

          {urlError && (
            <p role="alert" className="flex items-center gap-1.5 text-xs font-medium text-rose-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{urlError}</span>
            </p>
          )}
        </form>
      ) : (
        <div className="space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs text-slate-600">
            Sau khi bấm <strong>Export Model → TensorFlow.js → Download my model</strong> và giải nén file ZIP, hãy chọn đồng thời cả 3 tệp (<span className="font-mono">model.json</span>, <span className="font-mono">metadata.json</span>, <span className="font-mono">weights.bin</span>):
          </p>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-sky-700">
            <FolderUp className="h-4 w-4" />
            <span>Chọn 3 tệp mô hình từ máy</span>
            <input
              type="file"
              multiple
              accept=".json,.bin"
              onChange={handleLoadLocalFiles}
              className="sr-only"
            />
          </label>
          {filesError && (
            <p role="alert" className="flex items-center gap-1.5 text-xs font-medium text-rose-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{filesError}</span>
            </p>
          )}
        </div>
      )}

      {loadMessage && (
        <div
          role="status"
          className={`flex items-start gap-2 rounded-lg border p-3 text-xs ${
            loadState === 'ready'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : loadState === 'error'
                ? 'border-rose-200 bg-rose-50 text-rose-900'
                : 'border-slate-200 bg-slate-50 text-slate-700'
          }`}
        >
          {loadState === 'ready' ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
          ) : (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" />
          )}
          <span>{loadMessage}</span>
        </div>
      )}

      {/* Webcam & File Input Controls when model is ready */}
      {loadState === 'ready' && (
        <div className="space-y-3 border-t border-slate-100 pt-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleToggleWebcam}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 whitespace-nowrap transition-colors hover:bg-slate-50"
            >
              {isWebcamRunning ? (
                <>
                  <Square className="h-3.5 w-3.5 text-rose-600" />
                  <span>Tắt Webcam</span>
                </>
              ) : (
                <>
                  <Camera className="h-3.5 w-3.5 text-sky-600" />
                  <span>Bật Webcam</span>
                </>
              )}
            </button>

            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 whitespace-nowrap transition-colors hover:bg-slate-50">
              <Upload className="h-3.5 w-3.5 text-sky-600" />
              <span>Tải ảnh thẻ để kiểm tra</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="sr-only"
              />
            </label>
          </div>

          <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-900/5">
            <video
              ref={videoRef}
              muted
              playsInline
              className={`max-h-56 w-full object-cover ${isWebcamRunning ? 'block' : 'hidden'}`}
            />
            {!isWebcamRunning && uploadedPreviewUrl && (
              <img
                src={uploadedPreviewUrl}
                alt="Ảnh thẻ hóa chất tải lên để kiểm tra"
                referrerPolicy="no-referrer"
                className="max-h-56 w-full object-contain bg-white"
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
