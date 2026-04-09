import { Component, OnInit } from '@angular/core';
import { FeedbackService } from 'src/app/services/feedback.service';

@Component({
  selector: 'app-adminviewfeedback',
  templateUrl: './adminviewfeedback.component.html',
  styleUrls: ['./adminviewfeedback.component.css']
})
export class AdminviewfeedbackComponent implements OnInit {

  feedbackList: any[] = [];
  noDataFound: boolean = false;

  showProfileModal: boolean = false;
  selectedUser: any = null;
  isLoadingUser: boolean = false;

  constructor(private feedbackService: FeedbackService) {}

  ngOnInit(): void {
    this.loadAllFeedbacks();
  }

  loadAllFeedbacks(): void {
    this.feedbackService.getFeedbacks().subscribe({
      next: (data: any[]) => {
        console.log('RAW:', JSON.stringify(data[0]));
        this.feedbackList = data.map(item => ({
          feedbackId:   item.feedbackId,
          userId:       item.userId,
          feedbackText: item.feedbackText,
          date:         item.date
        }));
        this.noDataFound = this.feedbackList.length === 0;
      },
      error: () => {
        this.noDataFound = true;
      }
    });
  }

  showProfile(userId: number): void {
    this.selectedUser = null;
    this.isLoadingUser = true;
    this.showProfileModal = true;

    this.feedbackService.getUserById(userId).subscribe({
      next: (user: any) => {
        console.log('User:', user);
        this.isLoadingUser = false;
        this.selectedUser = {
          Email:        user.email        ?? user.Email        ?? 'N/A',
          Username:     user.username     ?? user.Username     ?? 'N/A',
          MobileNumber: user.mobileNumber ?? user.MobileNumber ?? 'N/A',
          UserRole:     user.userRole     ?? user.UserRole     ?? 'N/A'
        };
      },
      error: (err) => {
        console.error('Failed to fetch user:', err);
        this.isLoadingUser = false;
        this.selectedUser = {
          Email: 'N/A', Username: 'N/A', MobileNumber: 'N/A', UserRole: 'N/A'
        };
      }
    });
  }

  closeProfile(): void {
    this.showProfileModal = false;
    this.selectedUser = null;
  }

  formatDate(date: any): string {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric', month: 'short', day: 'numeric'
    });
  }
}