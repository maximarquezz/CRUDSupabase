import { Component } from '@angular/core';

@Component({
  selector: 'app-root',

  template: `
    <app-header></app-header>
    <app-form></app-form>
    <app-table></app-table>
    <app-footer></app-footer>
  `,

  styles: [``],
})
export class AppComponent {
  title = 'actGestion';
}
