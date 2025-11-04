import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  template: `
    <header class="w-100">
      <nav
        class="p-2 bg-success text-white navbar d-flex align-items-center border-bottom border-2 border-success-subtle"
      >
        <h2 class="p-1 fs-3">Gestión de Personas</h2>
      </nav>
    </header>
  `,
  styles: [``],
})
export class HeaderComponent {}
