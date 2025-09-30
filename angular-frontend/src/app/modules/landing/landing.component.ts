
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { LANDING_COPY } from './constants/landing.copy';

@Component({
  selector: 'app-landing',
  imports: [RouterModule],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.css'
})
export class LandingComponent {
   // Exponemos las constantes a la plantilla
  readonly copy = LANDING_COPY;

}