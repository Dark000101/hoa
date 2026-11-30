import { useState } from 'react';
import { TopNav, type AppTab } from './components/TopNav';
import { LabWorkspace } from './components/LabWorkspace';
import { WorkflowGuide } from './components/WorkflowGuide';
import { ReactionLibrary } from './components/ReactionLibrary';
import { QuizDiagnostic } from './components/QuizDiagnostic';

function getInitialTab(): AppTab {
  if (typeof window === 'undefined') return 'lab';
  const params = new URLSearchParams(window.location.search);
  const tab = params.get('tab');
  if (tab === 'guide' || tab === 'library' || tab === 'quiz') {
    return tab;
  }
  return 'lab';
}

function getInitialCards(): string[] {
  if (typeof window === 'undefined') return ['Na', 'H2O'];
  const params = new URLSearchParams(window.location.search);
  if (params.get('autostart') === '1') {
    return ['Na', 'H2O'];
  }
  return ['Na', 'H2O'];
}

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>(getInitialTab);
  const [selectedCardIds, setSelectedCardIds] = useState<string[]>(getInitialCards);
  const [initialStability, setInitialStability] = useState<number>(3);

  const handleQuickDemo = () => {
    setSelectedCardIds(['Na', 'H2O']);
    setInitialStability(3);
    setActiveTab('lab');
  };

  const handleLoadReactionToLab = (cardIds: string[]) => {
    setSelectedCardIds(cardIds);
    setInitialStability(3);
    setActiveTab('lab');
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <TopNav
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onQuickDemo={handleQuickDemo}
      />

      <main className="flex-1">
        {activeTab === 'lab' && (
          <LabWorkspace
            selectedCardIds={selectedCardIds}
            onChangeSelectedCards={setSelectedCardIds}
            onOpenGuide={() => setActiveTab('guide')}
            initialStability={initialStability}
          />
        )}

        {activeTab === 'guide' && <WorkflowGuide />}

        {activeTab === 'library' && (
          <ReactionLibrary onLoadReactionToLab={handleLoadReactionToLab} />
        )}

        {activeTab === 'quiz' && <QuizDiagnostic />}
      </main>

      <footer className="mt-12 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-4 py-5 text-xs text-slate-500 sm:px-6">
          <span>Hóa Học AI Lab · Thực hành nhận diện phản ứng hóa học với Teachable Machine</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setActiveTab('guide')}
              className="hover:text-slate-900"
            >
              Hướng dẫn 4 bước
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('library')}
              className="hover:text-slate-900"
            >
              Mẫu thẻ in
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
