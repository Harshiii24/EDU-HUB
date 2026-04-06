import { Component, OnInit } from '@angular/core';
import { User } from 'src/app/models/user.model';
import { FeedbackService } from 'src/app/services/feedback.service';
 
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  user:User={
    Email: '',
    Password: '',
    Username: '',
    MobileNumber: '',
    UserRole: ''
  }
  
  //  constructor(private feedbackService:FeedbackService) {
 
  // }
 
  isLoggedIn = false;
  role: string | null = '';
  ngOnInit(): void {
    const token = localStorage.getItem('authToken');
    this.isLoggedIn = !!token;
    this.role = localStorage.getItem('role');
    if(this.role!== null)
    {
      console.log(localStorage.getItem("userId"));
     const userid=Number(localStorage.getItem('userId'));
     console.log("after storing",userid);
    // this.feedbackService.getUserById(userid).subscribe(data=>{
    //   this.user=data;
    //   console.log(this.user);
 
    //});
    }
  }
 
 
}
 
 