import { Card, CardHeader, CardTitle } from './ui/card';
import { Category, QuestionItem } from '../types';

interface QuestionGridProps {
  categories: Category[];
  isAnswered: (itemId: string) => boolean;
  onSelect: (category: Category, item: QuestionItem) => void;
}

export default function QuestionGrid({ categories, isAnswered, onSelect }: QuestionGridProps) {
  return (
    <div className="grid gap-3 md:grid-cols-5">
      {categories.map((category) => (
        <div key={category.id} className="space-y-3">
          {category.items.map((item) => {
            const answered = isAnswered(item.id);
            return (
              <button
                key={item.id}
                className={`w-full h-20 rounded-3xl text-2xl font-semibold transition focus:outline-none focus:ring-2 focus:ring-cyan-400/70 ${
                  answered
                    ? 'bg-slate-700 text-slate-500 cursor-not-allowed opacity-70'
                    : 'bg-slate-800 text-cyan-300 hover:bg-cyan-500/20'
                }`}
                disabled={answered}
                onClick={() => !answered && onSelect(category, item)}
              >
                {item.value}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
