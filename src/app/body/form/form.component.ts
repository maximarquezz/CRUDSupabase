import { Component, Input, SimpleChanges } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { PersonasApiService } from 'src/app/services/personas-api.service';
import { Personas } from 'src/app/services/personas.interface';

@Component({
  selector: 'app-form',
  template: `
    <section class="container mt-3">
      <section class="d-flex justify-content-between align-items-center">
        <h4 class="m-0 p-0 fw-bold fs-5">Listado de Personas</h4>
        <button
          (click)="toggleForm = !toggleForm; resetForm()"
          class="btn btn-primary text-white fw-bold"
        >
          Añadir Nuevo Estudiante
        </button>
      </section>
    </section>

    <hr class="container" />

    <form class="container" *ngIf="toggleForm" [formGroup]="formPersonas">
      <article class="row g-4 mb-3">
        <section class="col-sm-12 col-md-6">
          <div class="bg-light rounded-2 p-3">
            <label class="fw-bold w-100">
              DNI<br />
              <input
                type="number"
                class="form-control mt-2 form-control"
                placeholder="Ingrese su número de documento"
                required
                formControlName="dni"
                [ngClass]="
                  formPersonas.get('dni')?.invalid &&
                  formPersonas.get('dni')?.touched
                    ? 'is-invalid'
                    : 'is-valid'
                "
              />
              <ng-template
                [ngIf]="
                  formPersonas.get('dni')?.invalid &&
                  formPersonas.get('dni')?.touched
                "
              >
                <div class="text-danger mt-2">El DNI es obligatorio.</div>
              </ng-template>
            </label>
          </div>
        </section>
        <section class="col-sm-12 col-md-6">
          <div class="bg-light rounded-2 p-3">
            <label class="fw-bold w-100">
              Nombre y Apellido<br />
              <input
                type="text"
                class="form-control mt-2"
                placeholder="Escriba su nombre y apellido"
                required
                formControlName="nomap"
                [ngClass]="
                  formPersonas.get('nomap')?.invalid &&
                  formPersonas.get('nomap')?.touched
                    ? 'is-invalid'
                    : 'is-valid'
                "
              />
              <ng-template
                [ngIf]="
                  formPersonas.get('nomap')?.invalid &&
                  formPersonas.get('nomap')?.touched
                "
              >
                <div class="text-danger mt-2">El nombre es obligatorio.</div>
              </ng-template>
            </label>
          </div>
        </section>
      </article>

      <article class="row g-4 mb-2">
        <section class="col-sm-12 col-md-6">
          <div class="bg-light rounded-2 p-3">
            <label class="fw-bold w-100">
              Email<br />
              <input
                type="email"
                class="form-control mt-2"
                placeholder="name@example.com"
                required
                formControlName="email"
                [ngClass]="
                  formPersonas.get('email')?.invalid &&
                  formPersonas.get('email')?.touched
                    ? 'is-invalid'
                    : 'is-valid'
                "
              />
              <ng-template
                [ngIf]="
                  formPersonas.get('email')?.invalid &&
                  formPersonas.get('email')?.touched
                "
              >
                <div class="text-danger mt-2">El email es obligatorio.</div>
              </ng-template>
            </label>
          </div>
        </section>
        <section class="col-sm-12 col-md-6">
          <div class="bg-light rounded-2 p-3">
            <label class="fw-bold w-100">
              Fecha de Nacimiento<br />
              <input
                type="date"
                class="form-control mt-2"
                required
                formControlName="fecnac"
                [ngClass]="
                  formPersonas.get('fecnac')?.invalid &&
                  formPersonas.get('fecnac')?.touched
                    ? 'is-invalid'
                    : 'is-valid'
                "
              />
              <ng-template
                [ngIf]="
                  formPersonas.get('fecnac')?.invalid &&
                  formPersonas.get('fecnac')?.touched
                "
              >
                <div class="text-danger mt-2">
                  La fecha de nacimiento es obligatoria.
                </div>
              </ng-template>
            </label>
          </div>
        </section>
      </article>

      <article class="row mt-3">
        <section class="col-12">
          <button
            class="btn btn-primary me-3"
            [disabled]="formPersonas.invalid"
            (click)="guardarPersona()"
          >
            {{ modoEdicion ? 'Actualizar' : 'Guardar' }} Estudiante
          </button>
          <button (click)="cancelar()" class="btn btn-danger">
            Cancelar
          </button>
        </section>
      </article>
    </form>

    <hr class="container" *ngIf="toggleForm" />
  `,
  styles: [``],
})
export class FormComponent {
  toggleForm: boolean = false;
  modoEdicion: boolean = false;

  // Input para recibir persona desde el padre
  @Input() personaEditar?: Personas;

  formPersonas = this.fb.group({
    dni: ['', [Validators.required, Validators.minLength(8)]],
    nomap: [
      '',
      [Validators.required, Validators.minLength(3), Validators.maxLength(255)],
    ],
    email: ['', [Validators.required, Validators.email]],
    fecnac: ['', [Validators.required]],
  });

  constructor(
    private fb: FormBuilder,
    private perService: PersonasApiService
  ) { }

  // Detecta cambios en el Input personaEditar
  ngOnChanges(changes: SimpleChanges) {
    if (changes['personaEditar'] && this.personaEditar) {
      this.modoEdicion = true;
      this.toggleForm = true;

      // Pre-carga el formulario con los datos
      this.formPersonas.patchValue({
        dni: this.personaEditar.per_dni.toString(),
        nomap: this.personaEditar.per_nomap,
        email: this.personaEditar.per_email,
        fecnac: this.formatDate(this.personaEditar.per_fecnac),
      });

      // Scroll al formulario
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 100);
    }
  }

  // Formatea la fecha para el input type="date"
  formatDate(date: Date | string): string {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  // Guarda (crear o actualizar)
  // Guarda (crear o actualizar)
  guardarPersona() {
    if (this.formPersonas.invalid) {
      alert('Por favor complete todos los campos correctamente');
      return;
    }

    const formData: Partial<Personas> = {
      per_dni: Number(this.formPersonas.value.dni),
      per_nomap: this.formPersonas.value.nomap as string,
      per_email: this.formPersonas.value.email as string,
      per_fecnac: this.formPersonas.value.fecnac as any,
    };

    if (this.modoEdicion && this.personaEditar) {
      // Actualizar
      this.perService.editPersonas(this.personaEditar.per_id, formData)
        .subscribe(() => {
          alert('Usuario actualizado correctamente');
          this.resetForm();
        });
    } else {
      // Crear
      this.perService.postPersonas(formData).subscribe(() => {
        alert('Usuario guardado correctamente');
        this.resetForm();
      });
    }
  }

  // Resetea el formulario
  resetForm() {
    this.formPersonas.reset();
    this.modoEdicion = false;
    this.personaEditar = undefined;
  }

  // Cancela la operación
  cancelar() {
    this.toggleForm = false;
    this.resetForm();
  }
}
