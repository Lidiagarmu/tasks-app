import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../shared/services/auth.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { LOGIN_COPY } from './constants/login.copy';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule]
})
export class LoginComponent {
  loginForm: FormGroup;
  
  // 📌 Textos de copy  
  readonly copy = LOGIN_COPY;
      
  errorMessage: string | null = null;

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

 submit() {
  console.log('submit', this.loginForm.value);
  if (!this.loginForm.valid) return;

  const { email, password } = this.loginForm.value;
  console.log('Datos a enviar:', { email, password });

  this.auth.login({ email, password }).subscribe({
    next: (res) => {
      

      console.log('Login correcto', res);


      this.auth.saveSession(res.token, res.user);
      this.router.navigate(['/landing']);
    },
    error: (err) => {
      console.log('Error login', err);
      this.errorMessage = err.error?.error || 'Usuario o contraseña incorrectos';
    }
  });
}

}
