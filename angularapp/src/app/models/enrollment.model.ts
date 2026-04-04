import { Course } from "./course.model";
import { User } from "./user.model";

export interface Enrollment {
  EnrollmentId?: number;

  UserId: number;
  User?: User;        // ✅ optional

  CourseId: number;
  Course?: Course;    // ✅ optional

  EnrollmentDate: string;
  Status: string;

  // ✅ optional display fields (frontend mapping)
  Username?: string;
  CourseTitle?: string;
}
