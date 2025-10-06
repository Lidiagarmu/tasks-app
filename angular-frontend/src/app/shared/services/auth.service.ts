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

  private user: { name: string } | null = null;


  constructor(private http: HttpClient) {}

  register(data: any): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/register`, data);
  }

  login(data: any): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/login`, data);
  }

  saveToken(token: string) {
    if (!token) return;
    localStorage.setItem('token', token);
    this._loggedIn.next(true);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  logout() {
    localStorage.removeItem('token');
    this._loggedIn.next(false);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

   getUserName(): string {
    return this.user ? this.user.name : 'Invitado';
  }
}
