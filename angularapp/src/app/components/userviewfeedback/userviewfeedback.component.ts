
import { Component, OnInit } from '@angular/core';
import { FeedbackService } from '../../services/feedback.service';
import { Feedback } from '../../models/feedback.model';

@Component({
  selector: 'app-userviewfeedback',
  templateUrl: './userviewfeedback.component.html',
  styleUrls: ['./userviewfeedback.component.css']
})
export class UserviewfeedbackComponent implements OnInit {

  feedbackList: Feedback[] = [];
  showDeletePopup: boolean = false;
  selectedFeedbackId: number | null = null;

  constructor(private feedbackService: FeedbackService) {}

  ngOnInit(): void {
    this.loadFeedbacks();
  }

  loadFeedbacks(): void {
    const userId = localStorage.getItem('userId');

    if (!userId) {
      console.error('User ID not found');
      return;
    }

    this.feedbackService.getAllFeedbacksByUserId(userId).subscribe({
      next: (data: Feedback[]) => {
        console.log(userId);
        this.feedbackList = data;
      },
      error: err => {
        console.error('Error loading feedbacks', err);
      }
    });
  }

  confirmDelete(feedbackId: number): void {
    this.selectedFeedbackId = feedbackId;
    this.showDeletePopup = true;
  }

  cancelDelete(){
    this.showDeletePopup = false;
  }

  deleteFeedback(): void {
    if (this.selectedFeedbackId === null) {
      return;
    }

    this.feedbackService
      .deleteFeedback(this.selectedFeedbackId.toString())
      .subscribe({
        next: () => {
          this.showDeletePopup = false;
          this.selectedFeedbackId = null;
          this.loadFeedbacks(); // refresh list
        },
        error: err => {
          console.error('Delete failed', err);
          alert('Unable to delete feedback');
        }
      });
  }
}
