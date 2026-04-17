import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
})
export class App {

  isLoggedIn = false;
  isRegisterMode = false;
  currentSection = 'dashboard';

  username: string = '';
  password: string = '';
  email: string = '';
  contactNumber: string = '';
  role: string = '';

  errorMessage: string = '';

  users: any[] = [];

  
  showErrors: boolean = false;

  login() {
    if (this.username && this.password) {
      this.isLoggedIn = true;
      this.currentSection = 'dashboard';
      this.errorMessage = '';
    } else {
      this.errorMessage = 'Enter username and password';
    }
  }

  register() {

  this.showErrors = true;

  if (
    this.username &&
    this.password &&
    this.password.length >= 8 &&
    this.email &&
    this.contactNumber &&
    this.role
  ) {

    this.users.push({
      username: this.username,
      email: this.email,
      contactNumber: this.contactNumber,
      password: this.password,
      role: this.role
    });

    this.errorMessage = 'Registered successfully!';
    this.showErrors = false;

  } else {
    this.errorMessage = 'Please fill all required fields properly';
  }
}

  toggleMode() {
    this.isRegisterMode = !this.isRegisterMode;
    this.errorMessage = '';
    this.showErrors = false;
  }

  showSection(section: string) {
    this.currentSection = section;
  }

  logout() {
    this.isLoggedIn = false;
    this.username = '';
    this.password = '';
    this.email = '';
    this.contactNumber = '';
    this.role = '';
    this.showErrors = false;
  }
}