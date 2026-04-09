import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {

  


  faqs = [
    { question: 'How do I reset my password?', answer: 'Go to the login page and click Forgot Password to reset it via email.', open: false },
    { question: 'How do I enroll in a course?', answer: 'Browse courses, click Enroll and wait for educator approval.', open: false },
    { question: 'Is EDU-HUB free to use?', answer: 'Yes! EDU-HUB is completely free for both students and educators.', open: false },
    { question: 'How do I become an educator?', answer: 'Register and select the Educator role to start creating courses.', open: false },
    { question: 'How long does enrollment approval take?', answer: 'Educators typically approve enrollments within 24 hours.', open: false },
    { question: 'Can I submit feedback for a course?', answer: 'Yes! After enrolling in a course, you can submit feedback from your student dashboard.', open: false },
  ];

  toggleFaq(faq: any): void {
    faq.open = !faq.open;
  }
}