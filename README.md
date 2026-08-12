# Sis8tex

Frontend base de Ochotex desarrollado como boceto funcional en `Next.js`. El proyecto organiza una experiencia web inicial con navegacion responsive, buscador local, secciones informativas, servicios interactivos, catalogo de telas con filtros y un contacto demostrativo sin envio real.

## Descripcion

`Sis8tex` es el nombre tecnico del proyecto. `Ochotex` es el nombre publico mostrado en la interfaz.

El objetivo actual es dejar una base clara, escalable y mantenible para evolucionar despues hacia:

```text
Next.js -> API Go -> Supabase
                |
         Buscador con IA
```

## Tecnologias utilizadas

- Next.js con App Router
- TypeScript en modo estricto
- Tailwind CSS
- ESLint
- Node.js
- npm

## Requisitos

- Node.js 20 o superior
- npm 10 o superior

## Instalacion

1. Abre una terminal en `C:\xampp\htdocs\Sis8tex`
2. Instala dependencias:

```bash
npm install
```

## Comandos principales

Desarrollo local:

```bash
npm run dev
```

Validacion con ESLint:

```bash
npm run lint
```

Compilacion de produccion:

```bash
npm run build
```

## Arquitectura principal

Estructura resumida:

```text
src/
  app/            App Router, layout global y pagina principal
  components/     UI, layout, navegacion, secciones y bloques interactivos
  config/         Configuracion central del sitio y API
  constants/      Reservado para constantes compartidas
  data/           Contenido local y demostrativo
  lib/            Utilidades, cliente base de API y apoyo a busqueda
  services/       Capa local desacoplada para telas, servicios y busqueda
  types/          Tipos de dominio y contratos
```

Criterios actuales:

- Componentes visuales separados de datos y servicios
- Capa local preparada para reemplazarse despues por una API en Go
- Tipos de dominio centralizados para telas, servicios, busqueda y API
- Contenido visible en espanol
- Responsive y accesibilidad como base del boceto

## Funciones terminadas

- Encabezado responsive con estado activo y menu movil
- Hero inicial de Ochotex
- Buscador local con accesos rapidos
- Seccion Nosotros
- Seccion Proceso
- Servicios interactivos con detalle en escritorio y acordeon en movil
- Catalogo de telas
- Filtros locales y detalle de telas
- Contacto demostrativo con validacion local
- Footer con navegacion
- Base de accesibilidad y responsive revisada

## Datos que siguen siendo demostrativos

- Telas cargadas en `src/data/fabrics.ts`
- Servicios cargados en `src/data/services.ts`
- Textos de Nosotros, Proceso y Contacto
- Datos comerciales mostrados como pendientes de confirmacion
- Colores de referencia y muestras visuales CSS del catalogo
- Composiciones visuales CSS del hero, servicios y nosotros

## Limitaciones actuales

- No existe envio real del formulario
- No hay autenticacion ni registro de clientes
- No hay cotizaciones ni pedidos
- No hay precios ni stock real
- No existe integracion con Go
- No existe integracion con Supabase
- El buscador trabaja solo con datos locales
- No hay buscador con IA
- El contenido comercial sigue pendiente de validacion oficial

## Variables de entorno

Crear un archivo `.env.local` cuando sea necesario.

Variables actualmente previstas:

```env
NEXT_PUBLIC_API_URL=http://localhost:8080
API_INTERNAL_URL=http://localhost:8080
```

Uso actual:

- `NEXT_PUBLIC_API_URL`: base publica prevista para la futura API
- `API_INTERNAL_URL`: base interna prevista para integraciones del servidor

## Estado del boceto

Completado:

- Encabezado responsive
- Hero
- Buscador local
- Nosotros
- Proceso
- Servicios interactivos
- Catalogo de telas
- Filtros y detalles
- Contacto demostrativo
- Footer
- Accesibilidad y responsive

Pendiente:

- Contenido oficial
- Logotipo e imagenes reales
- Contacto real
- Precios y stock
- Envio del formulario
- Registro de clientes
- Cotizaciones
- Pedidos
- Integracion con Go
- Integracion con Supabase
- Buscador con IA
- Confirmacion de licencia de Segoe UI y Bahnschrift

## Proximas fases

1. Confirmar contenido oficial de Ochotex
2. Sustituir datos demostrativos por contenido validado
3. Conectar el frontend a una API en Go
4. Definir si Supabase apoyara almacenamiento, autenticacion o catalogo
5. Evaluar una etapa posterior para buscador con IA
