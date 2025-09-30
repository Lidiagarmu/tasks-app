/**
 * Archivo de constantes para la vista Tasks
 * Formato: objeto plano agrupado por secciones (hero, form, list, etc.)
 * Solo contiene strings o pequeños objetos, sin lógica.
 */

export const TASKS_COPY = {
  hero: {
    title: 'Lista de tareas'
  },
  search: {
    label: 'Buscar tareas',
    placeholder: 'Buscar tareas...'
  },
  form: {
    input: {
      placeholder: 'Escribe aquí...',
      ariaInvalid: 'true',
      ariaDescribedBy: 'title-required title-min'
    },
    errors: {
      required: 'El título es obligatorio.',
      minlength: 'Mínimo 3 caracteres.'
    },
    button: {
      add: 'Añadir'
    }
  },
  list: {
    noMatches: 'No hay coincidencias para “{{ search }}”.',
    deleteTaskAria: 'Eliminar tarea'
  }
};
