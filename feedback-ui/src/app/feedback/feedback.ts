import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FeedbackService } from '../services/feedback.service';
import { FeedbackQuestion } from '../models/feedback.model';
import { CameraCaptureComponent } from '../camera-capture-component/camera-capture-component';

@Component({
  selector: 'app-feedback',
  standalone: true,
  imports: [CommonModule, CameraCaptureComponent],
  templateUrl: './feedback.html',
  styleUrls: ['./feedback.css']
})
export class Feedback implements OnInit {
  questions: FeedbackQuestion[] = [];
  currentIndex = 0;
  answers: { [key: string]: string } = {};

  capturedImage: string = '';
  showQuestions: boolean = false;

  constructor(private service: FeedbackService, private router: Router) {}

  ngOnInit(): void {}

  startFeedback(imageBase64: string) {
  this.capturedImage = imageBase64;

  this.service.getQuestions().subscribe(data => {
    this.questions = data;
    this.currentIndex = 0;
    this.showQuestions = true; // ✅ AFTER data comes
  });
}


  selectOption(option: string) {
  const qid = this.currentQuestion?.id;
  if (!qid) return; // safety

  this.answers[qid] = option;

  this.currentIndex++;

  if (this.currentIndex >= this.questions.length) {
    this.service
      .saveAllResponses(this.answers, this.capturedImage)
      .subscribe(() => {
        this.router.navigate(['/thank-you']);
      });
  }
}


  get currentQuestion(): FeedbackQuestion {
    return this.questions[this.currentIndex];
  }
}
