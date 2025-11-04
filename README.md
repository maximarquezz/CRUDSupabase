# CRUD Angular + Supabase - Gestión de Personas

Aplicación web desarrollada con Angular 15+ y Supabase como backend para gestionar un sistema CRUD completo de personas.

## 📋 Descripción

Sistema que permite:
- **Crear** nuevos registros de personas
- **Leer** y visualizar listado completo
- **Actualizar** datos existentes mediante formulario reactivo
- **Eliminar** registros con confirmación

## 🚀 Instrucciones para Ejecutar

### Prerrequisitos
- Node.js (v16 o superior)
- npm (v8 o superior)
- Angular CLI (`npm install -g @angular/cli`)

### Instalación

1. Clonar el repositorio:
```bash
git clone <URL_DEL_REPOSITORIO>
cd actGestion
```

2. Instalar dependencias:
```bash
npm install
```

3. Ejecutar la aplicación:
```bash
ng serve
```

4. Abrir navegador en: `http://localhost:4200`

## 📦 Dependencias Principales

- **@angular/core** (^15.x): Framework principal
- **@angular/forms**: Formularios reactivos con validaciones
- **@angular/common/http**: Cliente HTTP para comunicación con API
- **rxjs**: Observables y programación reactiva
- **Bootstrap 5**: Estilos y componentes UI (vía CDN en index.html)

### Dependencias de Desarrollo
- **@angular/cli**: Herramientas de desarrollo
- **typescript**: Lenguaje de programación
- **@angular-devkit/build-angular**: Build del proyecto

## 🗄️ Configuración de Backend (Supabase)

### Estructura de la Tabla `Personas`
```sql
CREATE TABLE "Personas" (
  per_id BIGSERIAL PRIMARY KEY,
  per_dni BIGINT NOT NULL,
  per_nomap TEXT NOT NULL,
  per_email TEXT NOT NULL,
  per_fecnac DATE NOT NULL
);
```

### Credenciales (personas-api.service.ts)

Las credenciales de Supabase están configuradas en:
```
src/app/services/personas-api.service.ts
```

**Importante**: Para usar tu propia base de datos:
1. Crear proyecto en https://supabase.com
2. Ejecutar el SQL de creación de tabla
3. Actualizar `apiURL` y `apiKey` en el servicio

## 🏗️ Arquitectura del Proyecto
```
src/app/
├── body/
│   ├── form/          # Formulario reactivo (crear/editar)
│   └── table/         # Tabla de registros
├── services/
│   ├── personas-api.service.ts     # Servicio HTTP + BehaviorSubject
│   └── personas.interface.ts       # Interface TypeScript
├── header/            # Cabecera de la aplicación
├── footer/            # Pie de página
└── app.component.ts   # Componente principal (coordinador)
```

## ✨ Características Implementadas

### Formularios Reactivos
- Validaciones en tiempo real
- Feedback visual (is-valid/is-invalid)
- Mensajes de error personalizados
- Pre-carga de datos para edición

### Gestión de Estado
- **BehaviorSubject** para sincronización automática
- Actualización reactiva de tabla tras cada operación
- Sin necesidad de `window.location.reload()`

### Comunicación entre Componentes
- `@Input()` / `@Output()` para paso de datos
- AppComponent como coordinador central
- Flujo unidireccional de datos

### Operaciones CRUD
- **POST**: Creación con validación completa
- **GET**: Lectura con Observable
- **PATCH**: Actualización parcial
- **DELETE**: Eliminación con confirmación

## 🎨 Estilos y Responsividad

- Bootstrap 5 (Grid system)
- Diseño responsive (mobile-first)
- Paleta de colores: Verde (#28a745) como color principal
- Feedback visual en formularios

## ⚠️ Consideraciones para la Evaluación

1. **Sin localStorage/sessionStorage**: Toda la persistencia está en Supabase
2. **Manejo de errores**: Implementado con alerts (puede mejorarse con toasts)
3. **Validaciones**: Formulario bloqueado hasta completar campos correctamente
4. **Performance**: BehaviorSubject evita múltiples llamadas HTTP innecesarias
5. **TypeScript strict**: Tipos explícitos y aserciones donde es necesario

## 📝 Comentarios en el Código

Todos los métodos principales están comentados explicando:
- Propósito del método
- Parámetros recibidos
- Flujo de operación
- Manejo de observables

## 👤 Autor

**Maximiliano Marquez**
- Proyecto: CRUD Angular + Supabase
- Año: 2024

## 📄 Licencia

Proyecto educativo para la cátedra de Programación Frontend.
