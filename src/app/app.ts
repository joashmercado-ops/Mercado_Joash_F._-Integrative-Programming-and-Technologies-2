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

 
  isLoggedIn: boolean = false;

  
  username: string = '';
  password: string = '';
  errorMessage: string = '';

 
  login() {
    if (this.username === 'admin' && this.password === '1234') {
      this.isLoggedIn = true;
      this.errorMessage = '';
    } else {
      this.errorMessage = 'Invalid username or password';
    }
  }

  
  logout() {
    this.isLoggedIn = false;
    this.username = '';
    this.password = '';
    this.errorMessage = '';
  }

}