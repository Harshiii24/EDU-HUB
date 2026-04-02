import { Component, OnInit } from '@angular/core';
import { EnrollmentService } from 'src/app/services/enrollment.service';

@Component({
  selector: 'app-enrollmentlist',
  templateUrl: './enrollmentlist.component.html',
  styleUrls: ['./enrollmentlist.component.css']
})
export class EnrollmentlistComponent  implements OnInit{

  courses: any[] = [];
  searchText: string = '';
  successMessage = '';

  userId: string | null = '';

  // ✅ MATERIAL POPUP STATE
  showMaterialModal: boolean = false;
  selectedCourse: any = null;

  constructor(private enrollmentService: EnrollmentService) {}

  ngOnInit(): void {
    // Get logged-in user id from localStorage
    this.userId = localStorage.getItem('userId');

    // Mock data (matches your screenshot)
    this.courses = [
      {
        courseId: '1',
        courseName: 'demo',
        courseDescription: 'demo',
        startDate: '21-05-2024',
        endDate: '31-05-2024',
        material: {
          title: 'demo',
          description: 'demo',
          url: 'demo',
          uploadDate: 'May 31, 2024'
        }
      }
    ];
  }

  enroll(courseId: string) {
    if (!this.userId) {
      alert('User not logged in');
      return;
    }

    this.enrollmentService.enrollCourse(courseId, this.userId)
      .subscribe({
        next: () => {
          this.successMessage = 'Enrollment Successful';
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: () => {
          alert('Enrollment failed');
        }
      });
  }

  // ✅ OPEN MATERIAL POPUP (View Material)
  viewMaterial(course: any) {
    this.selectedCourse = course;
    this.showMaterialModal = true;
  }

  // ✅ CLOSE MATERIAL POPUP
  closeMaterial() {
    this.showMaterialModal = false;
    this.selectedCourse = null;
  }

  filteredCourses() {
    return this.courses.filter(c =>
      c.courseName.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }
}


