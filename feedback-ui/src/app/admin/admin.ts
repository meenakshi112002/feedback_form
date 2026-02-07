import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { FeedbackService } from '../services/feedback.service';
import { FeedbackQuestion } from '../models/feedback.model';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    HttpClientModule
  ],
  templateUrl: './admin.html',
  styleUrls: ['./admin.css']
})
export class Admin implements OnInit {

  questions: FeedbackQuestion[] = [];

  showAddForm = false;
  newQuestion = '';
  newOptions: string[] = ['', '', '', ''];

  editQuestionId: string | null = null;
  editQuestionText = '';
  editOptions: string[] = ['', '', '', ''];

  constructor(
    private service: FeedbackService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadQuestions();
  }

  loadQuestions() {
    this.service.getAllQuestions().subscribe(data => {
      this.questions = data;
    });
  }

  /* ---------- NAVIGATION ---------- */
  goToFeedbackDetails() {
    this.router.navigate(['/admin-feedback-details']);
  }

  /* ---------- ADD ---------- */
  openAddForm() {
    this.showAddForm = true;
  }

  closeAddForm() {
    this.showAddForm = false;
    this.newQuestion = '';
    this.newOptions = ['', '', '', ''];
  }

  addQuestion() {
    if (!this.newQuestion || this.newOptions.some(o => !o)) return;

    const q: FeedbackQuestion = {
      question: this.newQuestion,
      options: [...this.newOptions]
    };

    this.service.addQuestion(q).subscribe(() => {
      this.closeAddForm();
      this.loadQuestions();
    });
  }

  /* ---------- EDIT ---------- */
  startEdit(q: FeedbackQuestion) {
    if (!q.id) return;
    this.editQuestionId = q.id;
    this.editQuestionText = q.question;
    this.editOptions = [...q.options];
  }

  saveEdit() {
    if (!this.editQuestionId) return;

    const q: FeedbackQuestion = {
      question: this.editQuestionText,
      options: [...this.editOptions]
    };

    this.service.updateQuestion(this.editQuestionId, q).subscribe(() => {
      this.editQuestionId = null;
      this.loadQuestions();
    });
  }

  cancelEdit() {
    this.editQuestionId = null;
  }

  /* ---------- STATUS ---------- */
  deactivateQuestion(id?: string) {
    if (!id) return;
    this.service.deactivateQuestion(id).subscribe(() => this.loadQuestions());
  }

  reactivateQuestion(id?: string) {
    if (!id) return;
    this.service.reactivateQuestion(id).subscribe(() => this.loadQuestions());
  }
  goToAnalytics() {
    this.router.navigate(['/AdminAnalytics']);
  }
}
