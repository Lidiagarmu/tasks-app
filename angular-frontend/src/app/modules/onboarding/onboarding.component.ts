import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { ONBOARDING_COPY } from './constants/onboarding.copy';

@Component({
  selector: 'app-onboarding',
  imports: [CommonModule, RouterModule],
  templateUrl: './onboarding.component.html',
  styleUrl: './onboarding.component.css'
})
export class OnboardingComponent {

  // readonly: propiedad que no nos permite reasignar despues de inicializarla. 
  // nos reemplaza copy por el contenido de ONBOARDING_COPY el cual si podemos leer sus valores y acceder a sus propiedades
  readonly copy = ONBOARDING_COPY; 

   currentStep = 0; //paso actual. Para mostrar paso 1 del arreglo de steps


   //ahora steps viene de la constante 
  steps = this.copy.steps

  nextStep() {
    if (this.currentStep < this.steps.length - 1) {
      this.currentStep++;
    }
  }

  prevStep() {
    if (this.currentStep > 0) {
      this.currentStep--;
    }
  }
}
