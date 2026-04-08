import { useMemo, useState } from 'react';
import questionsData from './data/questions.json';
import QuestionDialog from './components/QuestionDialog';
import QuestionGrid from './components/QuestionGrid';
import { Category, QuestionItem } from './types';

function App() {
  const categories = useMemo(() => questionsData.categories as Category[], []);
  const [selected, setSelected] = useState<QuestionItem | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [answeredIds, setAnsweredIds] = useState<string[]>([]);

  const handleSelect = (category: Category, item: QuestionItem) => {
    setSelectedCategory(category);
    setSelected(item);
    setShowAnswer(false);
  };

  const markAnswered = (itemId: string) => {
    setAnsweredIds((current) => (current.includes(itemId) ? current : [...current, itemId]));
    closeModal();
  };

  const closeModal = () => {
    setSelected(null);
    setSelectedCategory(null);
    setShowAnswer(false);
  };

  const isAnswered = (itemId: string) => answeredIds.includes(itemId);

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-8 text-slate-100 sm:px-6 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col gap-4 text-center sm:text-left">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">Pubquiz</h1>
          </div>
        </header>

        <div className="grid gap-4 overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/90 p-4 shadow-card sm:p-6">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
            {categories.map((category) => (
              <div key={category.id} className="rounded-3xl border border-slate-800 bg-slate-950/90 p-5 shadow-card">
                <div className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">{category.title}</div>
              </div>
            ))}
          </div>

          <QuestionGrid categories={categories} isAnswered={isAnswered} onSelect={handleSelect} />
        </div>
      </div>

      <QuestionDialog
        selected={selected}
        selectedCategory={selectedCategory}
        showAnswer={showAnswer}
        onToggleShowAnswer={() => setShowAnswer((current) => !current)}
        onMarkAnswered={markAnswered}
        onClose={closeModal}
      />
    </div>
  );
}

export default App;
