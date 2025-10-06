import { Routes } from '@angular/router';
import { TasksComponent } from './modules/tasks/tasks.component';
import { LandingComponent } from './modules/landing/landing.component';
import { OnboardingComponent } from './modules/onboarding/onboarding.component';
import { LoginComponent } from './modules/login/login.component';
import { RegisterComponent } from './modules/register/register.component';
import { AuthGuard } from './shared/guards/auth.guard';

export const routes: Routes = [
  // Rutas públicas
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  // Redirigir raíz a login si no hay sesión
  { path: '', redirectTo: '/login', pathMatch: 'full' },

  // Rutas privadas (protección con AuthGuard)
  { path: 'landing', component: LandingComponent, canActivate: [AuthGuard] },
  { path: 'onboarding', component: OnboardingComponent, canActivate: [AuthGuard] },
  { path: 'tasks', component: TasksComponent, canActivate: [AuthGuard] },

  // fallback
  { path: '**', redirectTo: '/login' }
];
