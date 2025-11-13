# 🔧 Solución de Problemas - Error 404 en Vercel

## Error: 404 NOT_FOUND

Este error generalmente ocurre cuando el build falla o hay problemas de configuración.

### ✅ Pasos para Solucionar

#### 1. Verificar los Logs de Build en Vercel

1. Ve a tu proyecto en Vercel
2. Haz clic en la pestaña **"Deployments"**
3. Haz clic en el último deployment (el que falló)
4. Revisa los **"Build Logs"** para ver el error específico

**Errores comunes que verás:**
- `Error: Can't reach database server` → Falta DATABASE_URL
- `Prisma Client is not generated` → Problema con Prisma
- `Module not found` → Falta alguna dependencia

#### 2. Verificar Variables de Entorno

**IMPORTANTE**: Aunque aún no tengas la base de datos configurada, necesitas agregar una DATABASE_URL temporal para que el build no falle.

1. En Vercel, ve a **"Settings"** → **"Environment Variables"**
2. Agrega una variable temporal:
   - **Name**: `DATABASE_URL`
   - **Value**: `postgresql://temp:temp@temp:5432/temp?schema=public`
   - **Environment**: Production, Preview, Development (marca todas)

3. Haz clic en **"Save"**
4. Ve a **"Deployments"** y haz clic en **"Redeploy"** en el último deployment

#### 3. Verificar que Prisma esté Configurado Correctamente

Asegúrate de que en `prisma/schema.prisma` tengas:
```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

Si dice `provider = "sqlite"`, ejecuta:
```bash
npm run prepare:production
```

Luego haz commit y push:
```bash
git add .
git commit -m "Fix: Cambiar a PostgreSQL"
git push
```

#### 4. Verificar el Build Command

En Vercel, ve a **"Settings"** → **"General"** → **"Build & Development Settings"**

Asegúrate de que:
- **Build Command**: `npm run build` (o `prisma generate && next build`)
- **Output Directory**: `.next` (debería detectarse automáticamente)
- **Install Command**: `npm install` (o `pnpm install` si usas pnpm)

#### 5. Verificar que el Código esté Actualizado

Asegúrate de que hayas hecho push de todos los cambios:
```bash
git status
git add .
git commit -m "Fix: Preparar para producción"
git push
```

#### 6. Crear Base de Datos PostgreSQL

Una vez que el build funcione, crea la base de datos real:

1. En Vercel, ve a **"Storage"**
2. Haz clic en **"Create Database"**
3. Selecciona **"Postgres"**
4. Espera a que se cree
5. Copia la `DATABASE_URL` que se genera automáticamente
6. Ve a **"Settings"** → **"Environment Variables"**
7. Actualiza `DATABASE_URL` con la URL real de PostgreSQL
8. Haz **"Redeploy"**

### 🔍 Verificar que el Sitio Funcione

Después de seguir estos pasos:

1. Espera a que termine el build (puede tardar 2-5 minutos)
2. Ve a la URL de tu proyecto: `tu-proyecto.vercel.app`
3. Deberías ver la página principal

### ❌ Si Sigue Fallando

1. **Revisa los logs completos** en Vercel
2. **Verifica que todas las dependencias estén en `package.json`**
3. **Asegúrate de que no haya errores de TypeScript**:
   ```bash
   npm run lint
   ```
4. **Prueba hacer build localmente**:
   ```bash
   npm run build
   ```

Si el build local funciona pero falla en Vercel, el problema es de configuración en Vercel.

### 📞 Errores Específicos

#### Error: "Prisma Client is not generated"
**Solución**: El build command debe incluir `prisma generate`:
```json
"build": "prisma generate && next build"
```

#### Error: "Can't reach database server"
**Solución**: Agrega una DATABASE_URL temporal (ver paso 2 arriba)

#### Error: "Module not found: Can't resolve..."
**Solución**: Verifica que todas las dependencias estén en `package.json` y ejecuta:
```bash
npm install
git add package.json package-lock.json
git commit -m "Fix: Actualizar dependencias"
git push
```

