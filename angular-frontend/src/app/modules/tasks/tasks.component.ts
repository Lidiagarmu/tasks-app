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
//para validador personalizado
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';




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
  // 📌 Estados con fecha actual y hora mínima
  today: string = new Date().toISOString().split('T')[0];
  minTime: string = "00:00";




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
      }, { validators: futureDateTimeValidator()});
    }
     //Fin definicion formulario reactivo
 
     
  // MÉTODOS 

  
  // 🔹 Ciclo de vida
  ngOnInit() {
  this.loadTasks();

  //filtro de búsqueda
  this.search.valueChanges
    .pipe(
      startWith(this.search.value || ''),
      map(q => q.trim().toLowerCase()),
      debounceTime(200),
      distinctUntilChanged()
    )
    .subscribe(q => this.applyFilter(q));

     // 🔹 actualizar minTime dinámicamente
    this.form.get('dueDate')?.valueChanges.subscribe(date => {
    if (date === this.today) {
      // Si selecciona hoy → bloquear horas pasadas
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      this.minTime = `${hh}:${mm}`;
    } else {
      // Si selecciona otro día futuro → resetear
      this.minTime = "00:00";
    }
  });
}
  //Fin ngOnInit




  /// 🔹 Métodos de tareas


  //método para cargar las tareas
  loadTasks() {
  this.taskService.getOrderedTasks(this.order).subscribe(tasks => {
    const now = new Date(); 

        this.allTasks = tasks.map(task => {
           // 🔹 Si la fecha+hora de vencimiento ya pasó
      if (task.dueDateTime && new Date(task.dueDateTime) < now) {
        return { ...task, completed: true };
      }
      return task;
    });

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
  const dueDateTime = `${date}T${time}:00`;

  // Creamos la nueva tarea usando el valor del FormGroup
  const newTask: Task = {
    id: 0,
    title: this.form.value.title,
    completed: false,
    dueDateTime: dueDateTime,
  };

  // Llamamos al servicio para agregar la tarea
  this.taskService.addTask(newTask).subscribe((addedTask) => {
  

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

    //metodo para marcar como completadas las tareas cuya fecha de venciimento ya pasó y actualiza la lista
    checkExpiredTasks() {
      const now = new Date();
      let updated = false;

      this.allTasks.forEach(task => {
        if (task.dueDateTime && new Date(task.dueDateTime) < now && !task.completed) {
          task.completed = true;
          updated = true;
          this.taskService.updateTask(task).subscribe(); // opcional: guardar en backend
        }
      });

      if (updated) {
        this.applyFilter(this.search.value.trim().toLowerCase());
      }
    }


}


//validador que compruebe fecha y hora juntas
export function futureDateTimeValidator(): ValidatorFn {
  return (group: AbstractControl): ValidationErrors | null => {
    const date = group.get('dueDate')?.value;
    const time = group.get('dueTime')?.value;

    if (!date || !time) return null;

    const now = new Date();
    const selected = new Date(`${date}T${time}:00`);

    return selected < now ? { pastDateTime: true } : null;
  };
}

