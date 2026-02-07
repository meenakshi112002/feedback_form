import { Component } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { FeedbackService } from '../services/feedback.service';
import { DateWiseFeedback } from '../models/admin-feedback.model';

import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';

@Component({
  selector: 'app-admin-analytics',
  standalone: true,
  imports: [
    CommonModule,     // ✅ ngIf, ngFor, date pipe
    FormsModule,      // ✅ ngModel
    DatePipe          // ✅ date pipe
  ],
  templateUrl: './admin-analytics.html',
  styleUrls: ['./admin-analytics.css']
})
export class AdminAnalytics {

  fromDate!: string;
  toDate!: string;

  data: DateWiseFeedback[] = [];
  selectedImage: string | null = null;

  constructor(private service: FeedbackService) {}


  printPage() {
    window.print();
  }

  openImage(img: string) {
    this.selectedImage = img;
  }

  closeImage() {
    this.selectedImage = null;
  }

  downloadExcel() {
    const rows: any[] = [];

    this.data.forEach(day => {
      day.responses.forEach(resp => {
        resp.responses.forEach(qa => {
          rows.push({
            Date: day.date,
            Time: resp.createdAt,
            Question: qa.question,
            Answer: qa.answer
          });
        });
      });
    });

    const worksheet = XLSX.utils.json_to_sheet(rows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Feedback');

    const excelBuffer = XLSX.write(workbook, {
      bookType: 'xlsx',
      type: 'array'
    });

    saveAs(new Blob([excelBuffer]), 'feedback-report.xlsx');
  }

  autoLoadData() {
  // Only load if both dates are selected
  if (this.fromDate && this.toDate) {
    this.loadData();
  }
}

loadData() {
  this.service
    .getDateWiseFeedback(this.fromDate, this.toDate)
    .subscribe(res => this.data = res);
}

 // called when 'from' date changes
  onFromDateChange() {
    // reset 'to' date if it's earlier than 'from'
    if (this.toDate && this.toDate < this.fromDate) {
      this.toDate = '';
    }
  }

  // called when 'to' date changes
  onToDateChange() {
    if (this.fromDate && this.toDate) {
      this.loadData();
    }
  }
}
