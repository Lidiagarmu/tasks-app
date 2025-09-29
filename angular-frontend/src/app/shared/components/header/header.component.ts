import { Component } from '@angular/core';
import {LogoButtonComponent} from '../logo-button/logo-button.component';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, LogoButtonComponent],
  templateUrl: './header.component.html',
  
})
export class HeaderComponent {
  isOpen = false; // controla el menú hamburguesa
}
