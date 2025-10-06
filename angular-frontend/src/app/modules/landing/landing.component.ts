
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { LANDING_COPY } from './constants/landing.copy';

import { AuthService } from '../../shared/services/auth.service';



@Component({
  selector: 'app-landing',
  imports: [CommonModule,RouterModule],
  templateUrl: './landing.component.html'
})
export class LandingComponent {
   // Exponemos las constantes a la plantilla
  readonly copy = LANDING_COPY;


    constructor(public auth: AuthService, private router: Router) {
 
    
  }

}

