import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home {

  constructor(private router: Router) {}

  goToFeedback() {
    this.router.navigate(['/feedback']);
  }

  goToAdmin() {
    this.router.navigate(['/admin']);
  }

}
