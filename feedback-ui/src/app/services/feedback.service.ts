import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { FeedbackQuestion } from '../models/feedback.model';
import { DateWiseFeedback } from '../models/admin-feedback.model'; 

@Injectable({
  providedIn: 'root'
})
export class FeedbackService {

  private readonly BASE_URL = 'http://localhost:8090/api/feedback';

  constructor(private http: HttpClient) {}

  // ================= USER =================
  getQuestions(): Observable<FeedbackQuestion[]> {
    return this.http.get<FeedbackQuestion[]>(`${this.BASE_URL}/questions`);
  }

  // feedback.service.ts
saveAllResponses(answers: { [key: string]: string }, imageBase64: string) {
  return this.http.post(`${this.BASE_URL}/responses`, { answers, imageBase64 });
}


  // ================= ADMIN =================
  getAllQuestions(): Observable<FeedbackQuestion[]> {
    return this.http.get<FeedbackQuestion[]>(`${this.BASE_URL}/all-questions`);
  }

  addQuestion(question: FeedbackQuestion): Observable<FeedbackQuestion> {
    return this.http.post<FeedbackQuestion>(`${this.BASE_URL}/question`, question);
  }

  updateQuestion(questionId: string, question: FeedbackQuestion): Observable<FeedbackQuestion> {
    return this.http.put<FeedbackQuestion>(`${this.BASE_URL}/question/${questionId}`, question);
  }

  deactivateQuestion(questionId: string): Observable<void> {
    return this.http.put<void>(`${this.BASE_URL}/question/deactivate/${questionId}`, {});
  }

  reactivateQuestion(questionId: string): Observable<void> {
    return this.http.put<void>(`${this.BASE_URL}/question/reactivate/${questionId}`, {});
  }

  // ================= ADMIN FEEDBACK DETAILS =================
  getDateWiseFeedback(from: string, to: string) {
  return this.http.get<DateWiseFeedback[]>(
    `${this.BASE_URL}/admin/responses/date-wise?from=${from}&to=${to}`);
}

}
