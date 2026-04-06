import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {

  messageSent: boolean = false;

  contactData = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  sendMessage(): void {
    if (
      this.contactData.name.trim() &&
      this.contactData.email.trim() &&
      this.contactData.message.trim()
    ) {
      this.messageSent = true;
      this.contactData = { name: '', email: '', subject: '', message: '' };

      setTimeout(() => {
        this.messageSent = false;
      }, 4000);
    }
  }
}