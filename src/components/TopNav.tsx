export type AppTab = 'lab' | 'guide' | 'library' | 'quiz';

interface TopNavProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  onQuickDemo: () => void;
}

const NAV_ITEMS: { id: AppTab; label: string }[] = [
  { id: 'lab', label: 'Phòng thí nghiệm' },
  { id: 'guide', label: 'Hướng dẫn 4 bước' },
  { id: 'library', label: 'Thư viện phản ứng' },
  { id: 'quiz', label: 'Kiểm tra lỗi' },
];

export function TopNav({ activeTab, onSelectTab, onQuickDemo }: TopNavProps) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-4 py-3.5 sm:px-6 md:flex-nowrap md:py-4">
        <button
          type="button"
          onClick={() => onSelectTab('lab')}
          className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600"
        >
          Hóa Học AI Lab
        </button>

        <nav
          aria-label="Điều hướng chính"
          className="order-3 flex w-full items-center gap-5 overflow-x-auto border-t border-slate-100 pt-2.5 md:order-2 md:w-auto md:gap-7 md:overflow-visible md:border-t-0 md:pt-0"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 ${
                  isActive
                    ? 'text-sky-700'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-2.5 h-0.5 bg-sky-600 md:-bottom-[17px]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="order-2 shrink-0 md:order-3">
          <button
            type="button"
            onClick={onQuickDemo}
            className="rounded-lg bg-sky-600 px-3.5 py-2 text-xs sm:px-4 sm:text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
          >
            Thử phản ứng mẫu
          </button>
        </div>
      </div>
    </header>
  );
}
