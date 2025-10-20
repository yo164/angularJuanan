import { Component } from '@angular/core';

@Component({
  selector: 'app-prueba1',
  imports: [],
  templateUrl: './prueba1.component.html',
  styleUrl: './prueba1.component.scss'
})
export class Prueba1Component {
  cambiarMensaje(){
    return 'adios';
  }
}
