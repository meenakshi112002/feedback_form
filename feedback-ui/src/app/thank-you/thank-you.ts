import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-thank-you',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './thank-you.html',
  styleUrls: ['./thank-you.css']
})
export class ThankYou implements OnInit {

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Redirect to Home after 5 seconds
    setTimeout(() => {
      this.router.navigate(['/']);
    }, 5000);
  }
}
