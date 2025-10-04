import { Component } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd} from '@angular/router';

import { filter } from 'rxjs/operators';

import { ToastComponent } from './shared/components/toast/toast.component';
import { HeaderComponent } from './shared/components/header/header.component';
import { FooterComponent } from './shared/components/footer/footer.component';

import { AuthService } from './shared/services/auth.service';

import { CommonModule} from '@angular/common';




@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ToastComponent, HeaderComponent, FooterComponent, CommonModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'angular-frontend';

   isLoggedIn = false;

  constructor(private auth: AuthService, private router: Router) {
    // Suscribirse al observable para actualizar el estado cuando cambie (registro/login/logout)
    this.auth.loggedIn$.subscribe((val) => {
      this.isLoggedIn = val;
      console.debug('AppComponent: loggedIn changed ->', val);
    });

    // Mantener la comprobación en cada navegación también (por si se reinicia la app)
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.isLoggedIn = this.auth.isLoggedIn();
    });
  }
}
