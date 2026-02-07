export interface FeedbackQuestion {
  id?: string;   // optional, backend generates id
  question: string;
  options: string[];
  active?: boolean; // backend sets active automatically
}
