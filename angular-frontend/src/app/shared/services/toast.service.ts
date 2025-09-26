import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Toast } from '../interfaces/toast';

@Injectable({
  providedIn: 'root' // Esto hace que sea global y disponible en toda la app
})
export class ToastService {

  // Estado interno de los toasts
  private _toasts = new BehaviorSubject<Toast[]>([]);
  
  // Observable público que podemos subscribir en los componentes
  public toasts$ = this._toasts.asObservable();

  constructor() {}

  // Mostrar un nuevo toast
  show(toast: Omit<Toast, 'id'>) {
    const id = crypto?.randomUUID?.() || Math.random().toString(36).substring(2, 9);
    const newToast: Toast = { ...toast, id };

    // Agregar a la lista
    this._toasts.next([...this._toasts.getValue(), newToast]);

    // Auto-dismiss si duration > 0
    if (toast.duration > 0) {
      setTimeout(() => this.dismiss(id), toast.duration);
    }
  }

  // Eliminar un toast por id
  dismiss(id: string) {
    const updated = this._toasts.getValue().filter(t => t.id !== id);
    this._toasts.next(updated);
  }
}

 /*BehaviorSubject<Toast[]>: guarda la lista actual de toasts y permite que los componentes se suscriban a cambios en tiempo real.

toasts$: observable público para que los componentes escuchen los toasts y se actualicen automáticamente.

show(toast):

Genera un id único.

Inserta el nuevo toast en la lista.

Si duration > 0, programa dismiss automático.

dismiss(id): elimina un toast filtrando por id.*/