import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-logout-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl:'./logout-button.component.html'
})
export class LogoutButtonComponent {
  constructor(private auth: AuthService, private router: Router) {}

  logout() {
    this.auth.logout(); // limpia token y actualiza BehaviorSubject
    this.router.navigate(['/login']); // redirige al login
  }
}
