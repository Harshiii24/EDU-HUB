import { Component } from '@angular/core';
import { CourseService } from '../../services/course.service';
import { Course } from '../../models/course.model';
@Component({
  selector: 'app-educatoraddcourse',
  templateUrl: './educatoraddcourse.component.html',
  styleUrls: ['./educatoraddcourse.component.css']
})

export class EducatoraddcourseComponent {
  course: Course = {
    Title: '',
    Description: '',
    CourseStartDate: '',
    CourseEndDate: '',
    Category: '',
    Level: ''
  };

  constructor(private courseService: CourseService) {}

  submit() {
    this.courseService.addCourse(this.course).subscribe({
      next: () => alert('Course added'),
      error: err => alert(err.error)
    });
  }
}