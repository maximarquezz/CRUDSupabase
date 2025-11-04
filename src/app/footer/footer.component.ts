import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  template: `
    <footer
      class="d-flex align-items-center justify-content-evenly w-100 bg-success border-2 border-top border-success-subtle"
    >
      <p class="pt-2 text-white text-center">
        © 2024 Maximiliano Marquez, Supabase & Angular CRUD
      </p>
    </footer>
  `,
  styles: [``],
})
export class FooterComponent {}
