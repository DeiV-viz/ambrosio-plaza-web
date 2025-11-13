# Guía de Configuración - Sistema de Gestión Ambrosio Plaza

## 📋 Requisitos Previos

- Node.js 18+ instalado
- pnpm instalado (o npm/yarn)

## 🚀 Pasos de Instalación

### 1. Instalar dependencias

```bash
pnpm install
```

### 2. Configurar variables de entorno

Crea un archivo `.env` en la raíz del proyecto con el siguiente contenido:

```env
DATABASE_URL="file:./dev.db"
```

**Para producción con PostgreSQL:**
```env
DATABASE_URL="postgresql://usuario:password@localhost:5432/ambrosio_plaza?schema=public"
```

### 3. Generar el cliente de Prisma

```bash
pnpm prisma:generate
```

### 4. Ejecutar migraciones de base de datos

```bash
pnpm prisma:migrate
```

Esto creará la base de datos SQLite y todas las tablas necesarias.

### 5. Poblar la base de datos con datos iniciales

```bash
pnpm prisma:seed
```

Esto creará:
- Un administrador por defecto (usuario: `admin`, contraseña: `admin123`)
- Materias por año
- Pagos de ejemplo
- Eventos del calendario
- Períodos de inscripción
- Requisitos de inscripción
- Información de contacto

### 6. Iniciar el servidor de desarrollo

```bash
pnpm dev
```

La aplicación estará disponible en `http://localhost:3000`

## 🔐 Acceso al Panel de Administración

1. Ve a `http://localhost:3000/auth/login`
2. Usa las credenciales:
   - **Usuario:** `admin`
   - **Contraseña:** `admin123`

## 📁 Estructura del Proyecto

```
├── prisma/
│   ├── schema.prisma      # Schema de la base de datos
│   └── seed.js            # Script para poblar datos iniciales
├── src/
│   ├── app/
│   │   ├── api/           # API Routes (REST API)
│   │   │   ├── auth/      # Autenticación
│   │   │   ├── materias/  # CRUD de materias
│   │   │   ├── pagos/     # CRUD de pagos
│   │   │   ├── eventos/   # CRUD de eventos
│   │   │   ├── inscripciones/ # CRUD de inscripciones
│   │   │   └── contacto/  # CRUD de contacto
│   │   ├── admin/         # Panel de administración
│   │   ├── auth/          # Página de login
│   │   └── [páginas públicas]
│   └── lib/
│       ├── prisma.ts      # Cliente de Prisma
│       └── auth.ts        # Utilidades de autenticación
└── public/                # Archivos estáticos
```

## 🗄️ Base de Datos

### Modelos principales:

- **Admin**: Administradores del sistema
- **Materia**: Materias por año académico
- **Pago**: Pagos y mensualidades
- **Evento**: Eventos del calendario
- **PeriodoInscripcion**: Períodos de inscripción
- **RequisitoInscripcion**: Requisitos por categoría
- **Contacto**: Información de contacto

### Comandos útiles de Prisma:

```bash
# Ver la base de datos en el navegador
pnpm prisma studio

# Crear una nueva migración
pnpm prisma migrate dev --name nombre_migracion

# Resetear la base de datos (¡CUIDADO! Elimina todos los datos)
pnpm prisma migrate reset
```

## 🔄 Migración a PostgreSQL (Producción)

1. Instala PostgreSQL en tu servidor
2. Crea una base de datos:
   ```sql
   CREATE DATABASE ambrosio_plaza;
   ```
3. Actualiza el `schema.prisma`:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```
4. Actualiza `.env` con la URL de PostgreSQL
5. Ejecuta las migraciones:
   ```bash
   pnpm prisma migrate deploy
   ```
6. Ejecuta el seed:
   ```bash
   pnpm prisma:seed
   ```

## 🛠️ Scripts Disponibles

- `pnpm dev` - Inicia el servidor de desarrollo
- `pnpm build` - Construye la aplicación para producción
- `pnpm start` - Inicia el servidor de producción
- `pnpm lint` - Ejecuta el linter
- `pnpm prisma:generate` - Genera el cliente de Prisma
- `pnpm prisma:migrate` - Ejecuta las migraciones
- `pnpm prisma:seed` - Pobla la base de datos con datos iniciales

## 📝 Notas Importantes

- **Cambiar la contraseña del admin**: Después del primer login, es recomendable cambiar la contraseña del administrador desde el panel o directamente en la base de datos.
- **Backup de la base de datos**: En producción, asegúrate de hacer backups regulares de la base de datos.
- **Variables de entorno**: Nunca commitees el archivo `.env` con credenciales reales.

## 🐛 Solución de Problemas

### Error: "Cannot find module '@prisma/client'"
```bash
pnpm prisma:generate
```

### Error: "Database does not exist"
```bash
pnpm prisma:migrate
```

### Error: "Table already exists"
```bash
pnpm prisma migrate reset
pnpm prisma:migrate
pnpm prisma:seed
```

## 📞 Soporte

Para más información, consulta la documentación de:
- [Next.js](https://nextjs.org/docs)
- [Prisma](https://www.prisma.io/docs)
- [TypeScript](https://www.typescriptlang.org/docs)

