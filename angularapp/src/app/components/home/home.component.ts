import { Component, OnInit, OnDestroy } from '@angular/core';
import { User } from 'src/app/models/user.model';
import { FeedbackService } from 'src/app/services/feedback.service';
 
type Quote = { text: string; author: string };
 
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, OnDestroy {
 
  user: User = {
    Email: '',
    Password: '',
    Username: '',
    MobileNumber: '',
    UserRole: ''
  };
 
  isLoggedIn = false;
  role: string | null = '';
 
 
  studentQuotes: Quote[] = [
    { text: 'Education is the most powerful weapon which you can use to change the world.', author: 'Nelson Mandela' },
    { text: 'Success is the sum of small efforts, repeated day in and day out.', author: 'Robert Collier' },
    { text: 'The beautiful thing about learning is that no one can take it away from you.', author: 'B.B. King' },
    { text: 'Don’t watch the clock; do what it does. Keep going.', author: 'Sam Levenson' },
    { text: 'Learning never exhausts the mind.', author: 'Leonardo da Vinci' }
  ];
 

  educatorQuotes: Quote[] = [
    { text: 'A good teacher can inspire hope, ignite the imagination, and instill a love of learning.', author: 'Brad Henry' },
    { text: 'Teaching is the one profession that creates all other professions.', author: 'Unknown' },
    { text: 'The art of teaching is the art of assisting discovery.', author: 'Mark Van Doren' },
    { text: 'A teacher affects eternity; they can never tell where their influence stops.', author: 'Henry Adams' },
    { text: 'Good teaching is more a giving of right questions than a giving of right answers.', author: 'Josef Albers' }
  ];
 
 
  activeQuotes: Quote[] = [];
  activeQuoteIndex = 0;
  activeQuote: Quote = { text: '', author: '' };
 

  quoteAnimKey = 0;
 
  private quoteTimer: any;
 
  constructor(private feedbackService:FeedbackService) { }
  ngOnInit(): void {
    const token = localStorage.getItem('authToken');
    this.isLoggedIn = !!token;
    this.role = localStorage.getItem('role');
   
 
   
    if (this.isLoggedIn && this.role === 'Student') {
      this.activeQuotes = this.studentQuotes;
    } else if (this.isLoggedIn && this.role === 'Educator') {
      this.activeQuotes = this.educatorQuotes;
    } else {
     
      this.activeQuotes = [];
    }
 

    if (this.activeQuotes.length > 0) {
      this.activeQuoteIndex = 0;
      this.activeQuote = this.activeQuotes[0];
      this.startQuoteRotation(4500);
    }
 
    if (this.role !== null) {
      const userid = Number(localStorage.getItem('userId'));
      console.log('userId:', userid);
      this.feedbackService.getUserById(userid).subscribe(data=>this.user=data);
     
    }
  }
 
  ngOnDestroy(): void {
    this.stopQuoteRotation();
  }
 
  private startQuoteRotation(ms: number): void {
    this.stopQuoteRotation();
 
    this.quoteTimer = setInterval(() => {
      this.activeQuoteIndex = (this.activeQuoteIndex + 1) % this.activeQuotes.length;
      this.activeQuote = this.activeQuotes[this.activeQuoteIndex];
      this.quoteAnimKey++; // restart animation
    }, ms);
  }
 
  private stopQuoteRotation(): void {
    if (this.quoteTimer) {
      clearInterval(this.quoteTimer);
      this.quoteTimer = null;
    }
  }
}
 
 
 
 