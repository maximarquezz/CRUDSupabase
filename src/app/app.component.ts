import { Component } from '@angular/core';
import { Personas } from './services/personas.interface';

@Component({
  selector: 'app-root',
  template: `
    <app-header></app-header>
    <app-form [personaEditar]="personaSeleccionada"></app-form>
    <app-table (onEditar)="seleccionarPersona($event)"></app-table>
    <app-footer></app-footer>
  `,
  styles: [``],
})
export class AppComponent {
  title = 'actGestion';
  personaSeleccionada?: Personas;

  // Recibe persona desde tabla y la pasa al formulario
  seleccionarPersona(persona: Personas) {
    this.personaSeleccionada = persona;
  }
}
