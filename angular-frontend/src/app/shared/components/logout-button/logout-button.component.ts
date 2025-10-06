import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-logout-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button (click)="logout()" 
      class="flex items-center space-x-2 bg-white/10 hover:bg-white/20 text-white px-3 py-2 rounded-lg transition-all shadow-md hover:shadow-lg">
      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path stroke-linecap="round" stroke-linejoin="round" d="M14 8v-2a2 2 0 0 0 -2 -2h-7a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h7a2 2 0 0 0 2 -2v-2" />
        <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h12l-3-3" />
        <path stroke-linecap="round" stroke-linejoin="round" d="M18 15l3-3" />
      </svg>
      <span>Salir</span>
    </button>
  `
})
export class LogoutButtonComponent {
  constructor(private auth: AuthService, private router: Router) {}

  logout() {
    this.auth.logout(); // limpia token y actualiza BehaviorSubject
    this.router.navigate(['/login']); // redirige al login
  }
}
