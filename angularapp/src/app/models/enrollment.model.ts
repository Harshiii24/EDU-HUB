import { Course } from "./course.model";
import { User } from "./user.model";

export interface Enrollment {
  EnrollmentId?: number;
  UserId: number;
  User?: User;        
  CourseId: number;
  Course?: Course;    
  EnrollmentDate: string;
  Status: string;
  Username?: string;
  CourseTitle?: string;
}
