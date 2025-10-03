/**
 * Archivo de constantes para la vista Tasks
 * Formato: objeto plano agrupado por secciones (hero, search, form, list)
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
      ariaDescribedBy: 'title-required title-min'
    },
    errors: {
      required: 'El título es obligatorio.',
      minlength: 'Mínimo 3 caracteres.',
      requiredDate: 'La fecha es obligatoria.',
      requiredTime:'La hora es obligatoria.',
      pastDateTime: 'No puedes elegir una fecha u hora pasada.'
    },
    button: {
      add: 'Añadir'
    }
  },
  list: {
    noMatches: 'No hay coincidencias para “{{ search }}”.',
    deleteTaskAria: 'Eliminar tarea'
  },
  toast: {
    taskCreated: 'Tarea creada con éxito',
    taskDeleted: 'Tarea eliminada definitivamente'
  }
};
