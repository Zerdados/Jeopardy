export interface QuestionItem {
  id: string;
  value: number;
  question: string;
  answer: string;
}

export interface Category {
  id: string;
  title: string;
  items: QuestionItem[];
}
