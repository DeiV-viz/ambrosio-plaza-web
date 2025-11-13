# 🚀 Guía de Despliegue en Netlify - Ambrosio Plaza Web

## Pasos para Desplegar en Netlify

### Paso 1: Preparar Prisma para PostgreSQL

**IMPORTANTE**: SQLite no funciona en producción. Debes cambiar a PostgreSQL.

Ejecuta:
```bash
npm run prepare:production
```

Esto cambiará automáticamente el schema de Prisma de SQLite a PostgreSQL.

### Paso 2: Subir Código a GitHub

Si aún no lo has hecho:

```bash
git add .
git commit -m "Preparar para Netlify"
git push
```

### Paso 3: Crear Base de Datos PostgreSQL

Netlify no tiene base de datos integrada, así que necesitas usar un servicio externo:

#### Opción A: Supabase (Gratis - Recomendado) ⭐

1. Ve a [supabase.com](https://supabase.com)
2. Crea una cuenta (gratis)
3. Haz clic en "New Project"
4. Completa:
   - **Name**: `ambrosio-plaza-db`
   - **Database Password**: (guarda esta contraseña)
   - **Region**: Elige la más cercana
5. Espera 2-3 minutos a que se cree
6. Ve a **Settings** → **Database**
7. Busca "Connection string" → Selecciona **"URI"**
8. Copia la URL (se ve así: `postgresql://postgres:[PASSWORD]@db.xxxxx.supabase.co:5432/postgres`)
9. **Reemplaza `[PASSWORD]`** con la contraseña que guardaste
10. Guarda esta URL completa, la usarás en el siguiente paso

#### Opción B: Railway (Gratis con límites)

1. Ve a [railway.app](https://railway.app)
2. Crea una cuenta
3. "New Project" → "Add PostgreSQL"
4. Haz clic en PostgreSQL → "Variables"
5. Copia la `DATABASE_URL`
6. Guarda esta URL

#### Opción C: Neon (Gratis)

1. Ve a [neon.tech](https://neon.tech)
2. Crea una cuenta
3. Crea un nuevo proyecto
4. Copia la `DATABASE_URL` de la conexión

### Paso 4: Desplegar en Netlify

1. Ve a [netlify.com](https://netlify.com)
2. Inicia sesión con tu cuenta de GitHub
3. Haz clic en **"Add new site"** → **"Import an existing project"**
4. Selecciona tu repositorio de GitHub
5. Netlify detectará automáticamente Next.js
6. **Configuración del Build**:
   - **Build command**: `prisma generate && npm run build` (ya está en `netlify.toml`)
   - **Publish directory**: `.next` (ya está configurado)
7. **NO hagas clic en "Deploy" todavía**

### Paso 5: Configurar Variables de Entorno

Antes de desplegar, configura la base de datos:

1. En la pantalla de configuración de Netlify, haz clic en **"Show advanced"**
2. Haz clic en **"New variable"**
3. Agrega:
   - **Key**: `DATABASE_URL`
   - **Value**: La URL de PostgreSQL que copiaste (del Paso 3)
4. Haz clic en **"Deploy site"**

### Paso 6: Ejecutar Migraciones

Después de que Netlify despliegue tu sitio:

#### Opción A: Desde tu computadora (Recomendado)

1. Instala Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Conecta tu proyecto:
   ```bash
   netlify login
   netlify link
   ```

3. Descarga las variables de entorno:
   ```bash
   netlify env:pull .env.production
   ```

4. Ejecuta las migraciones:
   ```bash
   npx prisma migrate deploy
   ```

5. (Opcional) Ejecuta el seed para datos iniciales:
   ```bash
   npm run prisma:seed
   ```

#### Opción B: Desde Supabase/Railway Dashboard

1. Ve a tu base de datos en Supabase/Railway
2. Busca la opción "SQL Editor" o "Query"
3. Ejecuta las migraciones manualmente (más complejo)

### Paso 7: Verificar el Despliegue

1. Espera a que termine el build (2-5 minutos)
2. Netlify te dará una URL como: `tu-proyecto.netlify.app`
3. Visita la URL y verifica que todo funcione

### Paso 8: Configurar Dominio Personalizado (Opcional)

1. En Netlify, ve a **"Domain settings"**
2. Haz clic en **"Add custom domain"**
3. Ingresa tu dominio
4. Sigue las instrucciones para configurar DNS

## 🔧 Solución de Problemas

### Error 404 en Netlify

1. Ve a **"Site overview"** → **"Deploys"**
2. Haz clic en el último deploy
3. Revisa los **"Deploy log"** para ver el error

**Errores comunes:**

- **"Can't reach database server"** → Verifica que `DATABASE_URL` esté correcta
- **"Prisma Client is not generated"** → El build command debe incluir `prisma generate`
- **"Module not found"** → Ejecuta `npm install` y haz push

### El build falla

1. Verifica que `DATABASE_URL` esté configurada en Netlify
2. Verifica que el schema de Prisma esté en PostgreSQL (no SQLite)
3. Revisa los logs de build en Netlify

### La base de datos no funciona

1. Verifica que la `DATABASE_URL` sea correcta
2. Asegúrate de haber ejecutado las migraciones (`prisma migrate deploy`)
3. Verifica que la base de datos esté activa en Supabase/Railway

## 📝 Notas Importantes

1. **Base de Datos**: Netlify no incluye base de datos. Debes usar un servicio externo (Supabase recomendado)
2. **Variables de Entorno**: Siempre configura `DATABASE_URL` antes del primer deploy
3. **Migraciones**: Debes ejecutar las migraciones después del primer deploy
4. **Logo**: Asegúrate de que `logo-ambrosio-plaza.png` esté en la carpeta `public/`

## ✅ Checklist de Despliegue

- [ ] Ejecuté `npm run prepare:production`
- [ ] Subí el código a GitHub
- [ ] Creé una base de datos PostgreSQL (Supabase/Railway/Neon)
- [ ] Configuré `DATABASE_URL` en Netlify
- [ ] Desplegué el sitio en Netlify
- [ ] Ejecuté las migraciones (`prisma migrate deploy`)
- [ ] Verifiqué que el sitio funcione correctamente

## 🎉 ¡Listo!

Tu sitio estará disponible en: `tu-proyecto.netlify.app`

Para volver a desarrollo local:
```bash
npm run prepare:development
```

