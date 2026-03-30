import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
<<<<<<< HEAD

@NgModule({
  declarations: [
    AppComponent
=======
import { AdminnavComponent } from './adminnav/adminnav.component';
import { AdminviewfeedbackComponent } from './adminviewfeedback/adminviewfeedback.component';
import { AuthguardComponent } from './authguard/authguard.component';
import { EducatoraddcourseComponent } from './educatoraddcourse/educatoraddcourse.component';
import { EducatoraddmeterialComponent } from './educatoraddmeterial/educatoraddmeterial.component';
import { EducatoreditcourseComponent } from './educatoreditcourse/educatoreditcourse.component';
import { EducatorviewcourseComponent } from './educatorviewcourse/educatorviewcourse.component';
import { EnrollmentlistComponent } from './enrollmentlist/enrollmentlist.component';
import { ErrorComponent } from './error/error.component';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { MycourseComponent } from './mycourse/mycourse.component';
import { NavbarComponent } from './navbar/navbar.component';
import { RegistrationComponent } from './registration/registration.component';
import { StudentviewcourseComponent } from './studentviewcourse/studentviewcourse.component';
import { UseraddfeedbackComponent } from './useraddfeedback/useraddfeedback.component';
import { UsernavComponent } from './usernav/usernav.component';
import { UserviewfeedbackComponent } from './userviewfeedback/userviewfeedback.component';

@NgModule({
  declarations: [
    AppComponent,
    AdminnavComponent,
    AdminviewfeedbackComponent,
    AuthguardComponent,
    EducatoraddcourseComponent,
    EducatoraddmeterialComponent,
    EducatoreditcourseComponent,
    EducatorviewcourseComponent,
    EnrollmentlistComponent,
    ErrorComponent,
    HomeComponent,
    LoginComponent,
    MycourseComponent,
    NavbarComponent,
    RegistrationComponent,
    StudentviewcourseComponent,
    UseraddfeedbackComponent,
    UsernavComponent,
    UserviewfeedbackComponent
>>>>>>> 769604afddac673bccfe10a207c6746c70e4c479
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
