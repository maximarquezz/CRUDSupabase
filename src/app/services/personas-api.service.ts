import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Personas } from './personas.interface';
import { BehaviorSubject, tap } from 'rxjs';

let apiURL: string =
  'https://switawllxmjdoyzmlbrj.supabase.co/rest/v1/Personas';
let apiKey: string =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InN3aXRhd2xseG1qZG95em1sYnJqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIyMDQzNDgsImV4cCI6MjA3Nzc4MDM0OH0.3ysxQ0739_r9JbF1bKmDDbk1eCB_0SkGBdaWfUtRq6Q';
let auth: string =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InN3aXRhd2xseG1qZG95em1sYnJqIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjIwNDM0OCwiZXhwIjoyMDc3NzgwMzQ4fQ.uqDgxNf0KlfQhUaXOouWNi-SMmoZEH3Rzjm3J39p7Ag';

const headers = new HttpHeaders({
  apiKey: apiKey,
  Authorization: auth,
});

@Injectable({
  providedIn: 'root',
})
export class PersonasApiService {
  private personasSubject = new BehaviorSubject<Personas[]>([]);
  personas$ = this.personasSubject.asObservable(); // observable para componentes

  constructor(private httpCLI: HttpClient) {
    this.loadPersonas(); // carga inicial
  }

  // Cargar todas las personas y actualizar el BehaviorSubject
  private loadPersonas() {
    this.httpCLI.get<Personas[]>(apiURL, { headers }).subscribe((data) => {
      this.personasSubject.next(data);
    });
  }

  // Método opcional si querés obtener personas una vez sin afectar el observable
  getPersonas() {
    return this.httpCLI.get<Personas[]>(apiURL, { headers });
  }

  // Al guardar, actualiza la lista automáticamente
  postPersonas(formPersonasJSON: any) {
    return this.httpCLI.post(apiURL, formPersonasJSON, { headers }).pipe(
      tap(() => this.loadPersonas()) // actualiza los datos luego del POST
    );
  }

  deletePersonas(idPersona: number) {
    return this.httpCLI.delete(`${apiURL}?per_id=eq.${idPersona}`, { headers }).pipe(
      tap(() => this.loadPersonas()) // igual que en postPersonas
    );
  }

  editPersonas(idPersona: number, datos: Partial<Personas>) {
    return this.httpCLI.patch(`${apiURL}?per_id=eq.${idPersona}`, datos, { headers }).pipe(
      tap(() => this.loadPersonas())
    );
  }
}
