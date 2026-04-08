import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Category, QuestionItem } from '../types';

interface QuestionDialogProps {
  selected: QuestionItem | null;
  selectedCategory: Category | null;
  showAnswer: boolean;
  onToggleShowAnswer: () => void;
  onMarkAnswered: (itemId: string) => void;
  onClose: () => void;
}

export default function QuestionDialog({
  selected,
  selectedCategory,
  showAnswer,
  onToggleShowAnswer,
  onMarkAnswered,
  onClose,
}: QuestionDialogProps) {
  return (
    <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {selectedCategory ? `${selectedCategory.title} — $${selected?.value}` : 'Question'}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          <p className="text-lg leading-8 text-slate-200">{selected?.question}</p>
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" onClick={onToggleShowAnswer}>
              {showAnswer ? 'Hide Answer' : 'Reveal Answer'}
            </Button>
            <Button variant="secondary" onClick={() => selected && onMarkAnswered(selected.id)}>
              Correct
            </Button>
            <Button variant="secondary" onClick={() => selected && onMarkAnswered(selected.id)}>
              Incorrect
            </Button>
            <Button onClick={onClose}>Close</Button>
          </div>
          {showAnswer && (
            <div className="rounded-3xl bg-slate-900 p-4 text-slate-100 shadow-card ring-1 ring-cyan-400/20">
              <p className="text-base leading-7">{selected?.answer}</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
