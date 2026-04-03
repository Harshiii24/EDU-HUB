import { Component, OnInit } from '@angular/core';
import { EnrollmentService } from 'src/app/services/enrollment.service';
import { Enrollment } from 'src/app/models/enrollment.model';

type StatusFilter = 'All' | 'Pending' | 'Approved' | 'Rejected';

@Component({
  selector: 'app-enrollmentlist',
  templateUrl: './enrollmentlist.component.html',
  styleUrls: ['./enrollmentlist.component.css']
})
export class EnrollmentlistComponent implements OnInit {

  enrollments: Enrollment[] = [];

  searchText: string = '';
  selectedStatus: StatusFilter = 'All';

  successMessage: string = '';
  errorMessage: string = '';
  loading: boolean = false;

  constructor(private enrollmentService: EnrollmentService) {}

  ngOnInit(): void {
    this.enrollments = [
      {
        EnrollmentId: 1,
        UserId: 101,
        CourseId: 201,
        EnrollmentDate: '2026-04-01T00:00:00',
        Status: 'Rejected',
        Username: 'Student',
        CourseTitle: 'DemoCourse1'
      },
      {
        EnrollmentId: 2,
        UserId: 102,
        CourseId: 202,
        EnrollmentDate: '2026-04-02T00:00:00',
        Status: 'Approved',
        Username: 'Student',
        CourseTitle: 'Course 1'
      },
      {
        EnrollmentId: 3,
        UserId: 103,
        CourseId: 203,
        EnrollmentDate: '2026-04-03T00:00:00',
        Status: 'Pending',
        Username: 'user',
        CourseTitle: 'DemoCourse1'
      }
    ] as any;
   
  }
  
  

  loadAllEnrollments(): void {
    this.loading = true;
    this.errorMessage = '';

    this.enrollmentService.getAllEnrollments().subscribe({
      next: (data) => {
        this.enrollments = data || [];
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.errorMessage = 'Failed to load enrollments.';
        setTimeout(() => (this.errorMessage = ''), 3000);
      }
    });
  }

  approve(enr: Enrollment): void {
    const updated: Enrollment = {
      ...enr,
      Status: 'Approved'
    };

    this.enrollmentService.updateEnrollmentStatus(String(enr.EnrollmentId), updated).subscribe({
      next: () => {
        enr.Status = 'Approved'; // instant UI update
        this.showSuccess('Enrollment approved successfully.');
      },
      error: () => this.showError('Failed to approve enrollment.')
    });
  }

  // ✅ Reject
  reject(enr: Enrollment): void {
    const updated: Enrollment = {
      ...enr,
      Status: 'Rejected'
    };

    this.enrollmentService.updateEnrollmentStatus(String(enr.EnrollmentId), updated).subscribe({
      next: () => {
        enr.Status = 'Rejected'; // instant UI update
        this.showSuccess('Enrollment rejected successfully.');
      },
      error: () => this.showError('Failed to reject enrollment.')
    });
  }

  filteredEnrollments(): Enrollment[] {
    const txt = this.searchText.trim().toLowerCase();

    return this.enrollments.filter((e: any) => {
      const username = (e.Username || e.username || '').toLowerCase();
      const courseTitle = (e.CourseTitle || e.CourseName || e.courseTitle || e.courseName || '').toLowerCase();
      const status = (e.Status || e.status || '').toLowerCase();

      const matchesSearch =
        !txt || username.includes(txt) || courseTitle.includes(txt);

      const matchesStatus =
        this.selectedStatus === 'All' || status === this.selectedStatus.toLowerCase();

      return matchesSearch && matchesStatus;
    });
  }

  getStatusClass(status: any): string {
    const s = (status || '').toLowerCase();
    if (s === 'approved') return 'status approved';
    if (s === 'rejected') return 'status rejected';
    return 'status pending';
  }

  private showSuccess(msg: string) {
    this.successMessage = msg;
    this.errorMessage = '';
    setTimeout(() => (this.successMessage = ''), 2500);
  }

  private showError(msg: string) {
    this.errorMessage = msg;
    this.successMessage = '';
    setTimeout(() => (this.errorMessage = ''), 3000);
  }
}
