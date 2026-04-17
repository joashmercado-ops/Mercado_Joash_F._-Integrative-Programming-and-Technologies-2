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
    if (this.username && this.password && this.email && this.contactNumber && this.role) {

      this.users.push({
        username: this.username,
        email: this.email,
        contactNumber: this.contactNumber,
        password: this.password,
        role: this.role
      });

      this.errorMessage = 'Registered! You can now login.';
      this.isRegisterMode = false;

    } else {
      this.errorMessage = 'Fill all fields';
    }
  }

  toggleMode() {
    this.isRegisterMode = !this.isRegisterMode;
    this.errorMessage = '';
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
  }
}