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
  templateUrl: './tasks.component.html'
})
export class TasksComponent implements OnInit {


  //ESTADOS

  // 📌 Textos de copy
  readonly copy = TASKS_COPY; // <-- Aquí exponemos en una constante los textos a la plantilla

  // 📌 Estados de tareas
  tasks: Task[] = [];
  allTasks: Task[] = [];
  filteredTasks: Task[] = [];
  // 📌 Estado de formulario reactivo
  form: FormGroup;

  // 📌 Estado para el control de  búsqueda
  search = new FormControl('', { nonNullable: true });

  // 📌 Estado de orden
  order: 'ASC' | 'DESC' = 'ASC';



    // CONSTRUCTOR: solo para inicializaciones que requieren dependencias
  
    //Definimos FormGroup en el constructor usando FormBuilder para formularios reactivos
   //estado: Esto crea un formulario reactivo con un control llamado title que es requerido y con mínimo 3 caracteres
    constructor(
      private taskService: TaskService,
      private fb: FormBuilder, 
      private toastService: ToastService
     ) {
      // Inicialización del formulario
      this.form = this.fb.group({
        title: ['', [Validators.required, Validators.minLength(3)]],
        dueDate: ['', Validators.required], // nuevo campo
        dueTime: ['', Validators.required] // nuevo campo 
      });
    }
     //Fin definicion formulario reactivo
 
     
  // MÉTODOS 

  
  // 🔹 Ciclo de vida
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
  //Fin ngOnInit




  /// 🔹 Métodos de tareas


  //método para cargar las tareas
  loadTasks() {
  this.taskService.getOrderedTasks(this.order).subscribe(tasks => {
    this.allTasks = tasks;
    this.applyFilter(this.search.value.trim().toLowerCase());
  });
}

   //método para filtrar tareas
  applyFilter(q: string) {
    if (!q) {
      this.filteredTasks = this.allTasks;
      return;
    }
    this.filteredTasks = this.allTasks.filter(t => t.title.toLowerCase().includes(q));
  }
 

  //método para manejar el envío del formulario
  onSubmit(): void {
  // No hacer nada si el formulario es inválido
  if (this.form.invalid) return;


  const date = this.form.value.dueDate; // '2025-10-02'
  const time = this.form.value.dueTime; // '14:30'
  // Combinar en formato ISO local: '2025-10-02T14:30'
  const dueDateTime = `${date}T${time}`;

  // Creamos la nueva tarea usando el valor del FormGroup
  const newTask: Task = {
    id: 0,
    title: this.form.value.title,
    completed: false,
    dueDateTime: this.form.value.dueDateTime,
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

  
  //método para marcar/desmarcar tarea como completada (revertir su estado)
  toggleTask(task: Task): void {
    task.completed = !task.completed;
    this.taskService.updateTask(task).subscribe(() => this.loadTasks());
  }


  //método para eliminar tarea
  deleteTask(id: number): void {
    this.taskService.deleteTask(id).subscribe(() => this.loadTasks());

     // 🔔 Disparar toast de éxito
    this.toastService.show({
      message: this.copy.toast.taskDeleted,
      type: 'success',
      duration: 5000
    });

  
  }


  //método para ordenar tareas ASC/DESC por su id
  toggleOrder(): void {
    // Alterna entre ASC y DESC
    this.order = this.order === 'ASC' ? 'DESC' : 'ASC';

    this.taskService.getOrderedTasks(this.order).subscribe(tasks => {
    this.allTasks = tasks;
    this.applyFilter(this.search.value.trim().toLowerCase());
      });
    }



  //método para optimizar ngFor
  //le dices a Angular cómo identificar cada elemento (usualmente con un id) para evitar renderizar toda la lista cada vez que cambia
  trackById(_index: number, task: Task): number {
  return task.id;
}







}


