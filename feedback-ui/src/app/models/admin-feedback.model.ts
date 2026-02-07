export interface QuestionAnswer {
  questionId: string;
  question: string;
  answer: string;
}

export interface AdminFeedbackResponse {
  responseId: string;
  createdAt: string;
  imageBase64: string;
  responses: QuestionAnswer[];
}

export interface DateWiseFeedback {
  date: string;
  responses: AdminFeedbackResponse[];
}