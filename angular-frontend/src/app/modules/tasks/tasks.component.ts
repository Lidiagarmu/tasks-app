import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../shared/services/task-service.service';
import { Task } from '../../shared/interfaces/task';
import { RouterModule } from '@angular/router';

//importaciones para formularios reactivos
 import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormControl } from '@angular/forms';

//importaciones para busqueda y filtrado
 import { startWith, map, debounceTime, distinctUntilChanged } from 'rxjs/operators';

 //importacion para notificaciones
import { ToastService } from '../../shared/services/toast.service';


//import del copy
import { TASKS_COPY } from './constants/tasks.copy';


@Component({
  selector: 'app-tasks',
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './tasks.component.html',
  styleUrls: ['./tasks.component.css']
})
export class TasksComponent implements OnInit {

readonly copy = TASKS_COPY; // <-- Aquí exponemos los textos a la plantilla

  tasks: Task[] = [];

  
  //Definimos FormGroup en el constructor usando FormBuilder para formularios reactivos
  //estado: Esto crea un formulario reactivo con un control llamado title que es requerido y con mínimo 3 caracteres
  form: FormGroup;

    constructor(private taskService: TaskService, private fb: FormBuilder,  private toastService: ToastService ) {
      this.form = this.fb.group({
        title: ['', [Validators.required, Validators.minLength(3)]]
      });
    }
  //Fin definicion formulario reactivo


 
  //estados para el control de busqueda
  search = new FormControl('', { nonNullable: true });
  allTasks: Task[] = [];
  filteredTasks: Task[] = [];
  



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




  //Nuevo loadTasks que guarda todas las tareas y aplica el filtro y metodo applyFilter
  loadTasks() {
  this.taskService.getOrderedTasks(this.order).subscribe(tasks => {
    this.allTasks = tasks;
    this.applyFilter(this.search.value.trim().toLowerCase());
  });
}


   //metodo applyFilter para filtrar tareas
  applyFilter(q: string) {
    if (!q) {
      this.filteredTasks = this.allTasks;
      return;
    }
    this.filteredTasks = this.allTasks.filter(t => t.title.toLowerCase().includes(q));
  }
 



//Añadimos metodo onSubmit para manejar el envío del formulario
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
  this.taskService.addTask(newTask).subscribe((addedTask) => {

    //en lugar de esto  para recargar lista -> this.loadTasks();  

    //esto para que la tarea nueva aparezca al final de la lista sin recargar todo
    this.allTasks.push(addedTask); // nuevo al final
    this.applyFilter(this.search.value.trim().toLowerCase());
    
    this.form.reset(); // limpiamos el input

    // 🔔 Disparar toast
    this.toastService.show({
      message: this.copy.toast.taskCreated,
      type: 'success',
      duration: 5000 // 5 segundos
    });



  });
}
  //Fin metodo onSubmit() para usar formularios reactivos

  

  //metodo toggleTask para marcar/desmarcar tarea como completada (revertir su estado)
  toggleTask(task: Task): void {
    task.completed = !task.completed;
    this.taskService.updateTask(task).subscribe(() => this.loadTasks());
  }

  //metodo deleteTask para eliminar tarea
  deleteTask(id: number): void {
    this.taskService.deleteTask(id).subscribe(() => this.loadTasks());

     // 🔔 Disparar toast de éxito
    this.toastService.show({
      message: this.copy.toast.taskDeleted,
      type: 'success',
      duration: 5000
    });

  
  }


  //trackBy function para optimizar ngFor
  //le dices a Angular cómo identificar cada elemento (usualmente con un id) para evitar renderizar toda la lista cada vez que cambia
  trackById(_index: number, task: Task): number {
  return task.id;
}

    //estado para el orden
    order: 'ASC' | 'DESC' = 'ASC'; // estado inicial

    //nuevo metodo
    toggleOrder(): void {
      // Alterna entre ASC y DESC
      this.order = this.order === 'ASC' ? 'DESC' : 'ASC';

      this.taskService.getOrderedTasks(this.order).subscribe(tasks => {
        this.allTasks = tasks;
        this.applyFilter(this.search.value.trim().toLowerCase());
      });
    }


}


