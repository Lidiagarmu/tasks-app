import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../shared/services/task-service.service';
import { Task } from '../../shared/interfaces/task';
import { RouterModule } from '@angular/router';

//importaciones para formularios reactivos
 import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormControl } from '@angular/forms';

//importaciones para busqueda y filtrado
 import { startWith, map, debounceTime, distinctUntilChanged } from 'rxjs/operators';


@Component({
  selector: 'app-tasks',
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './tasks.component.html',
  styleUrls: ['./tasks.component.css']
})
export class TasksComponent implements OnInit {
  tasks: Task[] = [];

  //Definimos FormGroup en el constructor usando FormBuilder para formularios reactivos
  //Esto crea un formulario reactivo con un control llamado title que es requerido y con mínimo 3 caracteres
    form: FormGroup;

    constructor(private taskService: TaskService, private fb: FormBuilder) {
      this.form = this.fb.group({
        title: ['', [Validators.required, Validators.minLength(3)]]
      });
    }
  //Fin definicion formulario reactivo


  //estados y metodos para busqueda y filtrado
      //estado para el control de busqueda
        search = new FormControl('', { nonNullable: true });
        allTasks: Task[] = [];
        filteredTasks: Task[] = [];
  //fin estados y metodos para busqueda y filtrado

  /* ANTIGUO ngOnInit
  ngOnInit(): void {
    this.loadTasks();
  }
    */

  //Nuevo ngOnInit con suscripcion al valor del control de busqueda
  ngOnInit() {
  this.loadTasks();
  this.search.valueChanges
    .pipe(
      startWith(this.search.value || ''),
      map(q => q.trim().toLowerCase()),
      debounceTime(200),
      distinctUntilChanged()
    )
    .subscribe(q => this.applyFilter(q));
}
  //Fin nuevo ngOnInit


  /* ANTIGUO loadTasks

  loadTasks(): void {
    this.taskService.getTasks().subscribe(
      (tasks) => this.tasks = tasks,
      (error) => console.error('Error fetching tasks:', error)
    );
  }

  */

  //Nuevo loadTasks que guarda todas las tareas y aplica el filtro y metodo applyFilter
  loadTasks() {
  this.taskService.getTasks().subscribe(tasks => {
    this.allTasks = tasks;
    this.applyFilter(this.search.value.trim().toLowerCase());
  });
}

  applyFilter(q: string) {
    if (!q) {
      this.filteredTasks = this.allTasks;
      return;
    }
    this.filteredTasks = this.allTasks.filter(t => t.title.toLowerCase().includes(q));
  }
  //Fin nuevo loadTasks y metodo applyFilter



  //Añadimos metodo onSubmit para manejar el envío del formulario

/**
 * Maneja el evento de envío del formulario para crear una nueva tarea.
 *
 * Flujo:
 *  ❌ Problema: El usuario intenta enviar un formulario inválido.
 *  ✅ Solución: La función retorna sin realizar ninguna acción.
 *
 *  ✅ Si el formulario es válido:
 *    1. Se construye un objeto `Task` a partir de los valores del formulario.
 *    2. Se asigna un `id` inicial (0) y el estado `completed` como `false`.
 *    3. Se llama al servicio `taskService.addTask()` para persistir la tarea.
 *    4. Al completarse la petición:
 *       - Se recarga la lista de tareas con `loadTasks()`.
 *       - Se reinicia el formulario con `form.reset()`.
 * 
 * @method onSubmit
 * @returns {void} No retorna ningún valor.

 * @remarks
 * Este método depende de:
 *  - `form`: instancia de `FormGroup` que contiene los valores del formulario.
 *  - `taskService`: servicio encargado de manejar la persistencia de tareas.
 *  - `loadTasks()`: método local que recarga la lista de tareas en el componente.
 */
  onSubmit(): void {
  // No hacer nada si el formulario es inválido
  if (this.form.invalid) return;

  // Creamos la nueva tarea usando el valor del FormGroup
  const newTask: Task = {
    id: 0,
    title: this.form.value.title,
    completed: false
  };

  // Llamamos al servicio para agregar la tarea
  this.taskService.addTask(newTask).subscribe(() => {
    this.loadTasks(); // recargamos la lista
    this.form.reset(); // limpiamos el input
  });
}
  //Fin metodo onSubmit() para usar formularios reactivos

  

  toggleTask(task: Task): void {
    task.completed = !task.completed;
    this.taskService.updateTask(task).subscribe(() => this.loadTasks());
  }

  deleteTask(id: number): void {
    this.taskService.deleteTask(id).subscribe(() => this.loadTasks());
  }


  //trackBy function para optimizar ngFor
  //le dices a Angular cómo identificar cada elemento (usualmente con un id) para evitar renderizar toda la lista cada vez que cambia
  trackById(_index: number, task: Task): number {
  return task.id;
}

}


