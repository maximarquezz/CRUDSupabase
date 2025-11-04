import { Component, EventEmitter, Output } from '@angular/core';
import { PersonasApiService } from 'src/app/services/personas-api.service';
import { Personas } from 'src/app/services/personas.interface';

@Component({
  selector: 'app-table',
  template: `
    <table class="container mb-4 table-active">
      <thead class="bg-success text-white rounded-2">
        <tr>
          <th class="p-2 fs-6">DNI</th>
          <th class="p-2 fs-6">Nombre y Apellido</th>
          <th class="p-2 fs-6">Email</th>
          <th class="p-2 fs-6">Fecha de Nacimiento</th>
          <th class="p-2 fs-6">#</th>
          <th class="p-2 fs-6">Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr *ngFor="let persona of personas; index as i">
          <td class="p-2 fs-6 bg-light">{{ persona.per_dni }}</td>
          <td class="p-2 fs-6 bg-light">{{ persona.per_nomap }}</td>
          <td class="p-2 fs-6 bg-light">{{ persona.per_email }}</td>
          <td class="p-2 fs-6 bg-light">{{ persona.per_fecnac }}</td>
          <td class="p-2 fs-6 bg-light">{{ i + 1 }}</td>
          <td class="p-2 fs-6 bg-light d-flex justify-content-between gap-2">
            <button
              class="btn btn-warning text-white fw-bold w-100"
              (click)="editarPersonas(persona)"
            >
              Editar
            </button>
            <button
              class="btn btn-danger text-white fw-bold w-100"
              (click)="deletePersonas(persona.per_id)"
            >
              Eliminar
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  `,
  styles: [``],
})
export class TableComponent {
  personas: Personas[] = [];

  // Output para emitir persona al componente padre
  @Output() onEditar = new EventEmitter<Personas>();

  constructor(private perService: PersonasApiService) { }

  ngOnInit(): void {
    this.perService.personas$.subscribe((data) => {
      this.personas = data;
    });
  }

  deletePersonas(idPersona: number) {
    if (confirm('¿Estás seguro de eliminar este registro?')) {
      this.perService.deletePersonas(idPersona).subscribe(() => {
        alert('Usuario eliminado correctamente');
      });
    }
  }

  // Emite la persona seleccionada al padre
  editarPersonas(persona: Personas) {
    this.onEditar.emit(persona);
  }
}
