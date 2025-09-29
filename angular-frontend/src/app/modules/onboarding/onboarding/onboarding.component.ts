import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-onboarding',
  imports: [CommonModule, RouterModule],
  templateUrl: './onboarding.component.html',
  styleUrl: './onboarding.component.css'
})
export class OnboardingComponent {

   currentStep = 0;

  steps = [
    {
      title: "Paso 1. Ir a la lista de tareas",
      description: "Desde la página de inicio, haz clic en 'Ir a tareas' para acceder a tu lista de tareas.",
      placeholder: "Captura de la Landing.",
      image: "/assets/images/onboarding/paso1.png"
    },
    {
      title: "Paso 2. Escribir una tarea",
      description: "En el campo de texto 'Escribe aquí...' introduce el título de tu tarea, por ejemplo 'Comprar pan'.",
      placeholder: "Captura del campo de texto.",
      image: "/assets/images/onboarding/paso2.png"
    },
    {
      title: "Paso 3. Añadir la tarea",
      description: "Haz clic en el botón 'Añadir'. Tu nueva tarea aparecerá en la lista.",
      placeholder: "Captura mostrando la tarea añadida.",
      image: "/assets/images/onboarding/paso3.png"
    },
    {
      title: "Paso 4. Eliminar tareas",
      description: "Usa el botón de la papelera para eliminar la tarea.",
      placeholder: "Captura de la lista con el botón de eliminar.",
      image: "/assets/images/onboarding/paso4.png"
    },
    {
      title: "Paso 5. Búsqueda de tareas",
      description: "Usa el campo de búsqueda para encontrar rápidamente tareas existentes. Escribe palabras clave y observa cómo la lista se filtra automáticamente.",
      placeholder: "Captura input búsqueda.",
      image:"/assets/images/onboarding/paso5.png"
    }
  ];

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
