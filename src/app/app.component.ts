import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Prueba1Component } from './prueba1/prueba1.component';
import { HeaderComponent } from './header/header.component';
import { AboutmeComponent } from './aboutme/aboutme.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Prueba1Component, HeaderComponent, AboutmeComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'proyectoUno';


}
