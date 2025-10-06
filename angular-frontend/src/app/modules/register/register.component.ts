import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../shared/services/auth.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { REGISTER_COPY } from './constants/register.copy';



@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule]
})
export class RegisterComponent {
  registerForm: FormGroup;
     // 📌 Textos de copy
      readonly copy = REGISTER_COPY;

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {
    this.registerForm = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      passwordConfirm: ['', Validators.required],
      role: ['user']
    });
  }

  submit() {
    if (this.registerForm.invalid) return;

    this.auth.register(this.registerForm.value).subscribe({
      next: (res) => {
        console.debug('Register response:', res);
        if (res && res.token) {
          this.auth.saveSession(res.token, res.user);
          // usar navigateByUrl para forzar navegación
          this.router.navigateByUrl('/landing');
        } else {
          console.error('No token returned from register');
          alert('Registro: no se recibió token del servidor');
        }
      },
      error: (err) => {
        console.error(err);
        alert(err.error.error || 'Error al registrarse');
      }
    });
  }
}
