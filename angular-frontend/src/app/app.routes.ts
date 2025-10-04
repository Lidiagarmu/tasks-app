import { Routes } from '@angular/router';
import { TasksComponent } from './modules/tasks/tasks.component';
import { LandingComponent } from './modules/landing/landing.component';
import { OnboardingComponent } from './modules/onboarding/onboarding.component';

import { LoginComponent } from './modules/login/login.component';
import { RegisterComponent } from './modules/register/register.component';
import { AuthGuard } from './shared/guards/auth.guard';


export const routes: Routes = [
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },

    { path: '', redirectTo: '/login', pathMatch: 'full' },

    // Rutas protegidas: solo accesibles si hay sesión
    { path: 'landing', component: LandingComponent, canActivate: [AuthGuard] },
    { path: 'onboarding', component: OnboardingComponent, canActivate: [AuthGuard] },
    { path: 'tasks', component: TasksComponent, canActivate: [AuthGuard] },

    // fallback por si ponen ruta inexistente
    { path: '**', redirectTo: '/login' }
];



/* ANTES 

export const routes: Routes = [
    {path: "", component: LandingComponent},
    {path: "tasks", component: TasksComponent},
    { path: "onboarding", component: OnboardingComponent } 
];

*/
