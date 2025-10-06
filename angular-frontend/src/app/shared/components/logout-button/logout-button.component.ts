import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-logout-button',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './logout-button.component.html'
})
export class LogoutButtonComponent {
  constructor(private auth: AuthService) {}

  logout() {
    this.auth.logout();
  }
}
