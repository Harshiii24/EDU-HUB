import { Component , OnInit} from '@angular/core';
import { CourseService } from '../../services/course.service';
import { Course } from '../../models/course.model';

@Component({
  selector: 'app-educatorviewcourse',
  templateUrl: './educatorviewcourse.component.html'
})
export class EducatorviewcourseComponent implements OnInit {
  courses: Course[] = [];

  constructor(private courseService: CourseService) {}

  ngOnInit() {
    this.courseService.getAllCourses().subscribe(res => this.courses = res);
  }
}