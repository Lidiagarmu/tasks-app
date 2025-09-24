import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../shared/services/task-service.service';
import { Task } from '../../shared/interfaces/task';
import { RouterModule } from '@angular/router';

//importaciones para formularios reactivos
 import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-tasks',
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './tasks.component.html',
  styleUrls: ['./tasks.component.scss']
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



  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.taskService.getTasks().subscribe(
      (tasks) => this.tasks = tasks,
      (error) => console.error('Error fetching tasks:', error)
    );
  }

  /*
  //Metodo modificado para usar formularios reactivos   
   Añadimos metodo onSubmit para manejar el envío del formulario

  addTask(title: string): void {
    if (!title.trim()) return;
    const newTask: Task = { id: 0, title, completed: false };
    this.taskService.addTask(newTask).subscribe(() => this.loadTasks());
  }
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

  //Fin metodo modificado para usar formularios reactivos

  

  toggleTask(task: Task): void {
    task.completed = !task.completed;
    this.taskService.updateTask(task).subscribe(() => this.loadTasks());
  }

  deleteTask(id: number): void {
    this.taskService.deleteTask(id).subscribe(() => this.loadTasks());
  }
}
