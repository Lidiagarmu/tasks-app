/**
 * Archivo de constantes para la vista Onboarding
 * Formato: objeto plano agrupado por secciones
 * Solo contiene strings o pequeños objetos, sin lógica.
 */

export const ONBOARDING_COPY = {
  steps: [
    {
      title: 'Paso 1. Ir a la lista de tareas',
      description: "Desde la página de inicio, haz clic en 'Ir a tareas' para acceder a tu lista de tareas.",
      image: '/assets/images/onboarding/paso1.png'
    },
    {
      title: 'Paso 2. Escribir una tarea',
      description: "En el campo de texto 'Escribe aquí...' introduce el título de tu tarea, por ejemplo 'Comprar pan'.",
      image: '/assets/images/onboarding/paso2.png'
    },
    {
      title: 'Paso 3. Añadir la tarea',
      description: "Haz clic en el botón 'Añadir'. Tu nueva tarea aparecerá en la lista.",
      image: '/assets/images/onboarding/paso3.png'
    },
    {
      title: 'Paso 4. Eliminar tareas',
      description: 'Usa el botón de la papelera para eliminar la tarea.',
      image: '/assets/images/onboarding/paso4.png'
    },
    {
      title: 'Paso 5. Búsqueda de tareas',
      description: 'Usa el campo de búsqueda para encontrar rápidamente tareas existentes.',
      image: '/assets/images/onboarding/paso5.png'
    }
  ],
  cta: {
    backHome: 'Volver a Inicio',
    goTasks: 'Ir a tareas'
  }
};
