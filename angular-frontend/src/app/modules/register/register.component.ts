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

  passwordChecks = {
    length: false,
    lowercase: false,
    uppercase: false,
    number: false,
    symbol: false
  };

  get passwordStrength() {
    const count = Object.values(this.passwordChecks).filter(v => v).length;
    return Math.floor((count / 5) * 100); // porcentaje
  }

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {
    this.registerForm = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['',
       [
        Validators.required,
        Validators.minLength(6),
        Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{6,}$/)
      ]
      ],
      passwordConfirm: ['', Validators.required],
  role: ['ROLE_USER']
    });
        this.registerForm.get('password')?.valueChanges.subscribe(value => this.validatePassword(value));

  }

   validatePassword(password: string) {
    this.passwordChecks.length = password.length >= 6;
    this.passwordChecks.lowercase = /[a-z]/.test(password);
    this.passwordChecks.uppercase = /[A-Z]/.test(password);
    this.passwordChecks.number = /\d/.test(password);
    this.passwordChecks.symbol = /[\W_]/.test(password);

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
