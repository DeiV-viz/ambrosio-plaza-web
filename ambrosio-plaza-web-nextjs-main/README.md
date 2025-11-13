This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Sistema de Gestión Educativa - Ambrosio Plaza

Este proyecto es un sistema de gestión educativa desarrollado con Next.js para la Unidad Educativa Ambrosio Plaza.

## Rutas de la Aplicación

### Rutas Públicas
- `/` - Página principal del sistema con dashboard general
- `/auth/login` - Página de inicio de sesión para administradores

### Características de las Rutas

#### `/` (Página Principal)
- Dashboard principal del sistema
- Interfaz con sidebar responsive
- Iconos y navegación para diferentes módulos del sistema
- Diseño con gradiente azul y elementos glassmorphism
- **Submenú Administradores** con opciones desplegables:
  - Panel de Administración (icono Shield)
  - Gestión de Usuarios (icono UserCog)
- Menú lateral con navegación interactiva
- Estadísticas del sistema en tiempo real
- Secciones de acciones rápidas
- **Animaciones y efectos visuales avanzados**

#### `/auth/login` (Página de Login)
- Formulario de autenticación para administradores
- Campos de usuario y contraseña con validación
- Opción "Recordar sesión"
- Diseño responsive con glassmorphism
- Iconos de Lucide React para mejorar la UX
- Funcionalidad de mostrar/ocultar contraseña
- Enlace para volver al dashboard principal
- Enlace de recuperación de contraseña

## Funcionalidades del Dashboard

### Menú Lateral
- **Inicio**: Página principal del dashboard
- **Materias**: Gestión de materias académicas
- **Inscripciones**: Control de inscripciones estudiantiles
- **Pagos**: Administración de pagos y mensualidades
- **Documentos**: Gestión documental
- **Reportes**: Generación de reportes del sistema
- **Administradores** (Submenú desplegable):
  - **Panel de Administración**: Configuraciones generales del sistema
  - **Gestión de Usuarios**: Administración de usuarios y permisos

### Animaciones y Efectos Visuales

#### Efectos de Hover en Iconos del Menú
- **Inicio**: Escala y rotación sutil (3°)
- **Materias**: Escala y rotación inversa (-3°)
- **Inscripciones**: Escala y rotación (6°)
- **Pagos**: Escala aumentada y cambio de color a verde
- **Documentos**: Escala y rotación sutil (-2°)
- **Reportes**: Escala y movimiento vertical
- **Administradores**: Escala y rotación (12°)

#### Animaciones del Submenú
- **Despliegue suave**: Transición de altura, opacidad y posición
- **Panel de Administración**: Escala, cambio de color a amarillo y sombra
- **Gestión de Usuarios**: Escala y rotación completa (180°)
- **Indicadores de estado**: Animación de chevrones con escala y movimiento

#### Efectos en Acciones Rápidas
- **Horarios**: Escala y rotación (6°)
- **Pagos**: Escala y rotación inversa (-3°)
- **Seguimiento**: Escala aumentada y cambio de color
- **Ubicación**: Escala, movimiento vertical y cambio de color a rojo

#### Características Técnicas de las Animaciones
- **Duración**: 200-300ms para transiciones suaves
- **Easing**: `ease-in-out` para movimientos naturales
- **Transformaciones**: Scale, rotate, translate combinadas
- **Estados de grupo**: Uso de `group` y `group-hover` para efectos coordinados
- **Transiciones CSS**: `transition-all` y `transition-transform`

### Características Interactivas
- Sidebar responsive que se oculta en dispositivos móviles
- Submenús desplegables con animaciones suaves
- Iconos contextuales para cada opción del menú
- Estados hover y transiciones CSS avanzadas
- Efectos de vibración y movimiento en iconos

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Tecnologías Utilizadas

- **Next.js 14** - Framework de React con App Router
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Framework de CSS utilitario con animaciones
- **Lucide React** - Librería de iconos
- **React Hooks** - useState para manejo de estado

## Iconos Utilizados

### Menú Principal
- `Home` - Inicio
- `Book` - Materias
- `UserPlus` - Inscripciones
- `DollarSign` - Pagos
- `FileStack` - Documentos
- `BarChart3` - Reportes
- `Users` - Administradores

### Submenú Administradores
- `Shield` - Panel de Administración
- `UserCog` - Gestión de Usuarios

### Navegación
- `ChevronDown` - Indicador de submenú abierto
- `ChevronRight` - Indicador de submenú cerrado

### Acciones Rápidas
- `Calendar` - Horarios
- `CreditCard` - Pagos
- `Eye` - Seguimiento
- `MapPin` - Ubicación

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.