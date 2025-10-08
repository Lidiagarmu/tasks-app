import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';


interface AuthResponse {
  token: string;
  user: {
    id: number;
    fullName: string;
    email: string;
    role: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = 'http://localhost:8000/api';
  // Observable público para escuchar cambios en el estado de autenticación
  private _loggedIn = new BehaviorSubject<boolean>(this.getToken() !== null);
  public readonly loggedIn$ = this._loggedIn.asObservable();

  private user: { id: number; fullName: string; email: string; role: string } | null = null;


    constructor(private http: HttpClient) { 
      // Restaurar sesión si hay token
      const storedUser = localStorage.getItem('user');
      const token = localStorage.getItem('token');

      if (storedUser && token) {
        this.user = JSON.parse(storedUser);
        this._loggedIn.next(true);
      } else {
        this._loggedIn.next(false);
      }
    }


  register(data: any): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/register`, data);
  }

  login(data: any): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/login`, data);
  }


  saveSession(token: string, user: any) {
  
  if (!token) return;

  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));

  this.user = user;
  this._loggedIn.next(true);
}



  getToken(): string | null {
    return localStorage.getItem('token');
  }

  /**
   * Return a user-friendly name. Prefer stored user, then token payload, otherwise 'Invitado'.
   */
  getUserName(): string {
    if (this.user?.fullName) return this.user.fullName;

    const token = this.getToken();
    if (!token) return 'Invitado';

    try {
      const parts = token.split('.');
      if (parts.length < 2) return 'Invitado';
      const payloadJson = atob(parts[1].replace(/-/g, '+').replace(/_/g, '/'));
      // decodeURIComponent trick for unicode-safe base64
      const payload = JSON.parse(decodeURIComponent(payloadJson.split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      }).join('')));

      return payload.fullName || payload.name || payload.username || payload.email || 'Invitado';
    } catch (e) {
      return 'Invitado';
    }
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.user = null;
    this._loggedIn.next(false);
  }


  isLoggedIn(): boolean {
    return !!this.getToken();
  }

 // ...existing code...
}
