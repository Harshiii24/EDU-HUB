

import { Component } from '@angular/core';
import { FeedbackService } from '../../services/feedback.service';
import { Feedback } from 'src/app/models/feedback.model';

@Component({
  selector: 'app-useraddfeedback',
  templateUrl: './useraddfeedback.component.html',
  styleUrls: ['./useraddfeedback.component.css']
})
export class UseraddfeedbackComponent {

  feedbackText: string = '';
  showError: boolean = false;
  showSuccessPopup: boolean = false;

  constructor(private feedbackService: FeedbackService) {}

  submitFeedback() {
    if (!this.feedbackText.trim()) {
      this.showError = true;
      return;
    }

    this.showError = false;

    const feedback: Feedback = {
      UserId: Number(localStorage.getItem('userId')),
      FeedbackText: this.feedbackText,
      Date: new Date()
    };

    this.feedbackService.sendFeedback(feedback).subscribe({
      next: () => {
        this.feedbackText ='';
        this.showSuccessPopup = true;
      },
      error: () => {
        alert('Unable to submit feedback');
      }
    });
  }

  closePopup() {
    this.showSuccessPopup = false;
  }
}
