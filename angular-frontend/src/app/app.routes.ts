import { Routes } from '@angular/router';
import { TasksComponent } from './modules/tasks/tasks.component';
import { LandingComponent } from './modules/landing/landing.component';
import { OnboardingComponent } from './modules/onboarding/onboarding/onboarding.component';


export const routes: Routes = [
    {path: "", component: LandingComponent},
    {path: "tasks", component: TasksComponent},
    { path: "onboarding", component: OnboardingComponent } 
];


