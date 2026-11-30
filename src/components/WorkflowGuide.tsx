import { useState } from 'react';
import { Copy, Check, ExternalLink, Code2, Camera, Layers, Share2, Download } from 'lucide-react';
import { CHEMICAL_REACTIONS } from '../chem/reactions';
import { generateReactionSnippet, generateStandaloneHtml, type CodeTarget } from '../chem/engine';

interface StepDetail {
  number: string;
  shortTitle: string;
  title: string;
  summary: string;
  checklist: string[];
  proTip: string;
}

const GUIDE_STEPS: StepDetail[] = [
  {
    number: 'Bước 01',
    shortTitle: 'Chuẩn bị Thẻ & Ảnh',
    title: 'Chuẩn bị Thẻ Hóa Chất & Thu thập Dữ liệu (Dataset)',
    summary:
      'Mở teachablemachine.withgoogle.com → chọn Get Started → Image Project → Standard Image Model. Tạo mỗi chất hóa học thành một Class riêng.',
    checklist: [
      'Tạo tối thiểu 3 lớp: ví dụ Class 1 "The_Na", Class 2 "The_H2O", và BẮT BUỘC có Class "Nen_trong" (mặt bàn trống không có thẻ).',
      'In thẻ rõ ràng với biểu tượng hình học khác biệt (giúp AI phân biệt các dung dịch trong suốt như HCl và NaOH).',
      'Giữ nút Hold to Record để chụp 40–60 ảnh mỗi lớp ở nhiều góc nghiêng, khoảng cách gần-xa và ánh sáng khác nhau.',
    ],
    proTip:
      'Nếu muốn nhận diện hiện tượng thật thay vì thẻ giấy, hãy quay video cốc dung dịch màu xanh CuSO4 và cốc kết tủa trắng AgCl làm các lớp riêng biệt.',
  },
  {
    number: 'Bước 02',
    shortTitle: 'Huấn luyện Mô hình',
    title: 'Huấn luyện & Tinh chỉnh Siêu tham số (Training)',
    summary:
      'Nhấn Train Model trực tiếp trên trình duyệt. Với bộ thẻ hóa chất từ 4–10 lớp, cài đặt mặc định đã đạt độ chính xác rất cao.',
    checklist: [
      'Epochs: Giữ mức 50 (nếu số lượng lớp nhiều hơn 8 có thể tăng lên 70).',
      'Batch Size: Chọn 16 để cập nhật trọng số mượt mà trên dữ liệu vừa.',
      'Learning Rate: Giữ nguyên 0.001 để tránh học vẹt (overfitting) khi ánh sáng phòng thay đổi.',
    ],
    proTip:
      'Kiểm tra ngay ở cột Preview bên phải: đưa từng thẻ vào trước webcam và đảm bảo độ tin cậy đạt ≥ 90%, khi bỏ thẻ ra lớp "Nen_trong" phải nhảy lên ≥ 85%.',
  },
  {
    number: 'Bước 03',
    shortTitle: 'Xuất Mô hình (Export)',
    title: 'Xuất Mô hình (Export Model) sang Web hoặc Scratch',
    summary:
      'Nhấn nút Export Model ở góc trên cùng cột Preview để lấy đường dẫn mô hình hoặc tệp nhúng.',
    checklist: [
      'Cách nhanh nhất (Web / p5.js / Scratch): Chọn tab TensorFlow.js → Upload (sharable link) → nhấn Upload my model để nhận link https://teachablemachine.withgoogle.com/models/.../.',
      'Cách chạy ngoại tuyến (Offline): Chọn Download my model để tải tệp model.json, metadata.json và weights.bin.',
      'Dán link mô hình vừa tạo sang tab "Phòng thí nghiệm → Kết nối Teachable Machine thật" ngay trong ứng dụng này để thử nghiệm.',
    ],
    proTip:
      'Mỗi lần bạn chụp thêm ảnh và Train lại, nhớ bấm Update my cloud model để liên kết cũ cập nhật trọng số mới.',
  },
  {
    number: 'Bước 04',
    shortTitle: 'Lập trình Phản ứng',
    title: 'Lập trình Logic Phản Ứng & Chống Nhấp Nháy',
    summary:
      'Đừng kích hoạt phản ứng ngay khi độ tin cậy mới chạm mức cao trong 1 khung hình. Hãy kiểm tra ngưỡng ≥ 85% liên tục trong 8 khung hình.',
    checklist: [
      'Kiểm tra đồng thời 2 lớp (ví dụ: The_Na ≥ 0.85 VÀ The_H2O ≥ 0.85) hoặc nhận diện theo chuỗi (đặt thẻ A trước, thẻ B sau).',
      'Dùng biến đếm stableFrames: tăng +1 mỗi khung hình đạt ngưỡng, reset về 0 nếu mất thẻ.',
      'Khi stableFrames ≥ 8: hiển thị phương trình cân bằng, đổi màu dung dịch và phát âm thanh/hoạt ảnh sủi bọt khí.',
    ],
    proTip:
      'Sử dụng trình tạo mã tương tác ngay bên dưới để lấy đoạn mã chuẩn cho JavaScript thuần, p5.js hoặc Scratch.',
  },
];

export function WorkflowGuide() {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [selectedReactionId, setSelectedReactionId] = useState(CHEMICAL_REACTIONS[0].id);
  const [codeTarget, setCodeTarget] = useState<CodeTarget>('javascript');
  const [copied, setCopied] = useState(false);

  const currentStep = GUIDE_STEPS[activeStepIdx];
  const generatedCode = generateReactionSnippet(selectedReactionId, codeTarget);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(generatedCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadHtml = () => {
    const html = generateStandaloneHtml(selectedReactionId);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `phan-ung-${selectedReactionId}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <section aria-labelledby="guide-heading" className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6">
      {/* Header + Reference Illustration Split */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="text-xs font-semibold tracking-wide text-sky-700">
            LỘ TRÌNH THỰC HÀNH CHO GIÁO VIÊN & HỌC SINH
          </p>
          <h1
            id="guide-heading"
            className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl [text-wrap:balance]"
          >
            Cách sử dụng Teachable Machine để làm các phản ứng hóa học
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Không cần viết thuật toán học máy phức tạp. Chỉ với một webcam và 4 bước chuẩn hóa thẻ mẫu, bạn có thể biến mặt bàn học thành phòng thí nghiệm hóa học tương tác an toàn.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-slate-600">
            <span>Thời gian chuẩn bị: 15 phút</span>
            <span aria-hidden="true">·</span>
            <span>Không cần GPU rời</span>
            <span aria-hidden="true">·</span>
            <span>Hỗ trợ Web, p5.js, Scratch</span>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative h-full min-h-[220px] overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
            <img
              src="/src/assets/images/tm_webcam_card_setup_1796032688575.jpg"
              alt="Bố trí thẻ hóa chất Na, H2O, Fe dưới webcam để huấn luyện Teachable Machine"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Interactive 4-Step Navigator */}
      <div className="mt-10 rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
        <div
          role="tablist"
          aria-label="Các bước thực hiện Teachable Machine"
          className="grid grid-cols-2 gap-2 border-b border-slate-200 pb-4 lg:grid-cols-4"
        >
          {GUIDE_STEPS.map((step, idx) => {
            const isSelected = activeStepIdx === idx;
            const icons = [Camera, Layers, Share2, Code2];
            const StepIcon = icons[idx];
            return (
              <button
                key={step.number}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveStepIdx(idx)}
                className={`flex items-center gap-2.5 rounded-lg border px-3.5 py-3 text-left transition-colors ${
                  isSelected
                    ? 'border-sky-600 bg-sky-50 text-sky-950'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <StepIcon
                  className={`h-4 w-4 shrink-0 ${isSelected ? 'text-sky-700' : 'text-slate-400'}`}
                />
                <div className="min-w-0">
                  <div className="font-mono text-[11px] font-semibold text-sky-700">
                    {step.number}
                  </div>
                  <div className="truncate text-xs font-semibold text-slate-900">
                    {step.shortTitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div>
              <span className="font-mono text-xs font-semibold text-sky-700">
                {currentStep.number}
              </span>
              <h2 className="mt-1 font-display text-xl font-bold text-slate-900">
                {currentStep.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {currentStep.summary}
              </p>
            </div>

            <ul className="space-y-2.5 text-sm text-slate-700">
              {currentStep.checklist.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 rounded-lg border border-slate-100 bg-slate-50 px-3.5 py-2.5"
                >
                  <span className="mt-0.5 font-mono text-xs font-semibold text-sky-700">
                    0{i + 1}.
                  </span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <div className="rounded-lg border border-sky-200 bg-sky-50/70 p-3.5 text-xs leading-relaxed text-sky-950">
              <strong>Mẹo thực tế:</strong> {currentStep.proTip}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
              <img
                src="/src/assets/images/chem_reaction_glassware_1796032673651.jpg"
                alt="Minh họa 3 hiện tượng phản ứng hóa học rõ nét cho mô hình nhận diện: xanh lam CuSO4, hồng phenolphtalein, kết tủa trắng"
                referrerPolicy="no-referrer"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="p-3.5 text-xs text-slate-600">
                Các phản ứng có sự biến đổi màu sắc rõ rệt (CuSO₄, Phenolphtalein, kết tủa AgCl) cho độ chính xác phân loại cao nhất trên Teachable Machine.
              </div>
            </div>

            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setActiveStepIdx((i) => Math.max(0, i - 1))}
                disabled={activeStepIdx === 0}
                className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 disabled:opacity-40 hover:bg-slate-50"
              >
                Bước trước
              </button>
              <a
                href="https://teachablemachine.withgoogle.com/train/image"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:underline"
              >
                <span>Mở Teachable Machine</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => setActiveStepIdx((i) => Math.min(GUIDE_STEPS.length - 1, i + 1))}
                disabled={activeStepIdx === GUIDE_STEPS.length - 1}
                className="rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white disabled:opacity-40 hover:bg-sky-700"
              >
                Bước tiếp theo
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Reaction Code Generator */}
      <div className="mt-8 rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Trình tạo mã kích hoạt phản ứng hóa học
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Chọn phản ứng và nền tảng bạn sử dụng để lấy mã nguồn kiểm tra ngưỡng tin cậy ≥ 85% kèm chống nhiễu khung hình.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="code-reaction-select" className="sr-only">
              Chọn phản ứng hóa học
            </label>
            <select
              id="code-reaction-select"
              value={selectedReactionId}
              onChange={(e) => setSelectedReactionId(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 focus:border-sky-600 focus:outline-none"
            >
              {CHEMICAL_REACTIONS.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.requiredCardIds.join(' + ')} — {r.title}
                </option>
              ))}
            </select>

            <div
              role="group"
              aria-label="Nền tảng lập trình"
              className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5"
            >
              {(
                [
                  { id: 'javascript', label: 'JavaScript' },
                  { id: 'p5js', label: 'p5.js' },
                  { id: 'scratch', label: 'Scratch Logic' },
                ] as { id: CodeTarget; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCodeTarget(tab.id)}
                  aria-pressed={codeTarget === tab.id}
                  className={`rounded-md px-3 py-1 text-xs font-semibold whitespace-nowrap transition-colors ${
                    codeTarget === tab.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="relative mt-4">
          <div className="flex items-center justify-between rounded-t-lg border border-b-0 border-slate-800 bg-slate-900 px-4 py-2 text-xs text-slate-300">
            <span className="font-mono">
              {codeTarget === 'javascript'
                ? 'reaction-trigger.js'
                : codeTarget === 'p5js'
                  ? 'sketch.js'
                  : 'huong-dan-khoi-lenh.txt'}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadHtml}
                className="inline-flex items-center gap-1.5 rounded-md bg-sky-600 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-sky-500"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Tải file HTML (.html)</span>
              </button>
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center gap-1.5 rounded-md bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-100 transition-colors hover:bg-slate-700"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Đã sao chép</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Sao chép mã</span>
                  </>
                )}
              </button>
            </div>
          </div>
          <pre className="overflow-x-auto rounded-b-lg border border-slate-800 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-100">
            <code>{generatedCode}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}
