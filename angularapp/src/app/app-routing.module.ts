import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Authentication
import { LoginComponent } from './components/login/login.component';
import { RegistrationComponent } from './components/registration/registration.component'; 
import { AboutComponent } from './components/about/about.component';
import { ContactComponent } from './components/contact/contact.component';

// Home + Navigation
import { HomeComponent } from './components/home/home.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { UsernavComponent } from './components/usernav/usernav.component';
import { AdminnavComponent } from './components/adminnav/adminnav.component';

// Student Components
import { StudentviewcourseComponent } from './components/studentviewcourse/studentviewcourse.component';
import { MycourseComponent } from './components/mycourse/mycourse.component';
import { UseraddfeedbackComponent } from './components/useraddfeedback/useraddfeedback.component';
import { UserviewfeedbackComponent } from './components/userviewfeedback/userviewfeedback.component';

// Educator Components
import { EducatoraddcourseComponent } from './components/educatoraddcourse/educatoraddcourse.component';
import { EducatoraddmaterialComponent } from './components/educatoraddmaterial/educatoraddmaterial.component';
import { EducatorviewcourseComponent } from './components/educatorviewcourse/educatorviewcourse.component';
import { AdminviewfeedbackComponent } from './components/adminviewfeedback/adminviewfeedback.component';

// Enrollments
import { EnrollmentlistComponent } from './components/enrollmentlist/enrollmentlist.component';

// Error
import { ErrorComponent } from './components/error/error.component';
import { EducatoreditcourseComponent } from './components/educatoreditcourse/educatoreditcourse.component';

const routes: Routes = [

  // Default route → Login
   { path: '', redirectTo: '/home', pathMatch: 'full' },
  // { path: '', component:HomeComponent },

  // Authentication
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegistrationComponent },
  { path: 'about', component: AboutComponent },
{ path: 'contact', component: ContactComponent },

  // Dashboard
  { path: 'home', component: HomeComponent },

  // ---------- STUDENT ROUTES ----------
  { path: 'student/courses', component: StudentviewcourseComponent },
  { path: 'student/mycourses', component: MycourseComponent },
  { path: 'student/addfeedback', component: UseraddfeedbackComponent },
  { path: 'student/viewfeedback', component: UserviewfeedbackComponent },

  // ---------- EDUCATOR ROUTES ----------
  {path: 'educator/editcourse/:id', component:EducatoreditcourseComponent },
  { path: 'educator/addcourses', component: EducatoraddcourseComponent },
  { path: 'educator/addmaterial', component: EducatoraddmaterialComponent },
  { path: 'educator/viewcourses', component: EducatorviewcourseComponent },
  { path: 'educator/enrollments', component: EnrollmentlistComponent },
  { path: 'educator/feedbacks', component: AdminviewfeedbackComponent },

  // Navigation Components (optional routes)
  { path: 'navbar', component: NavbarComponent },
  { path: 'usernav', component: UsernavComponent },
  { path: 'adminnav', component: AdminnavComponent },

  // Error Page
  { path: 'error', component: ErrorComponent },

  // Wildcard (404 fallback)
  { path: '**', component: ErrorComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}