import { Component } from '@angular/core';
import {LogoButtonComponent} from '../logo-button/logo-button.component';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { LogoutButtonComponent } from '../logout-button/logout-button.component';




@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, LogoButtonComponent, LogoutButtonComponent, ],
  templateUrl: './header.component.html',
  
})
export class HeaderComponent {
  isOpen = false; // controla el menú hamburguesa

}
