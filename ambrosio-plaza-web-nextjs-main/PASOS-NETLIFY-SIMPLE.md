# 🚀 Pasos Simples para Netlify

## ✅ Paso 1: Verificar que Prisma esté en PostgreSQL

Tu `prisma/schema.prisma` ya está configurado para PostgreSQL (línea 9 dice `provider = "postgresql"`), así que **puedes saltarte este paso**.

Si necesitas cambiarlo manualmente, edita `prisma/schema.prisma` y asegúrate de que diga:
```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

## 📦 Paso 2: Instalar dependencias

```bash
npm install
```

Si sale algún error, compártelo y te ayudo a solucionarlo.

## 🗄️ Paso 3: Crear Base de Datos en Supabase

1. Ve a https://supabase.com
2. Crea una cuenta (gratis)
3. Haz clic en **"New Project"**
4. Completa:
   - **Name**: `ambrosio-plaza-db`
   - **Database Password**: (guarda esta contraseña, la necesitarás)
   - **Region**: Elige la más cercana a ti
5. Espera 2-3 minutos a que se cree el proyecto
6. Ve a **Settings** (icono de engranaje) → **Database**
7. Busca **"Connection string"**
8. Selecciona la pestaña **"URI"**
9. Copia la URL (se ve así: `postgresql://postgres.[PROJECT-REF]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres`)
10. **Reemplaza `[PASSWORD]`** con la contraseña que guardaste en el paso 4
11. Guarda esta URL completa, la usarás en Netlify

## 📤 Paso 4: Subir código a GitHub

```bash
git add .
git commit -m "Configurar para Netlify"
git push
```

## 🌐 Paso 5: Desplegar en Netlify

1. Ve a https://netlify.com
2. Inicia sesión con tu cuenta de GitHub
3. Haz clic en **"Add new site"** → **"Import an existing project"**
4. Selecciona tu repositorio de GitHub
5. Netlify detectará automáticamente Next.js
6. **ANTES de hacer clic en "Deploy site"**, haz clic en **"Show advanced"**
7. Haz clic en **"New variable"** y agrega:
   - **Key**: `DATABASE_URL`
   - **Value**: La URL de Supabase que copiaste (del Paso 3)
8. Haz clic en **"Deploy site"**
9. Espera 2-5 minutos a que termine el build

## 🔄 Paso 6: Ejecutar Migraciones

Después de que Netlify despliegue tu sitio:

```bash
# Instala Netlify CLI (solo la primera vez)
npm install -g netlify-cli

# Conecta tu proyecto a Netlify
netlify login
netlify link

# Descarga las variables de entorno
netlify env:pull .env.production

# Ejecuta las migraciones
npx prisma migrate deploy

# (Opcional) Carga datos iniciales
npm run prisma:seed
```

## ✅ ¡Listo!

Tu sitio estará disponible en: `tu-proyecto.netlify.app`

---

## ❓ Si hay errores

**Error en `npm install`:**
- Comparte el mensaje de error completo
- Verifica que tengas Node.js 18+ instalado: `node --version`

**Error en el build de Netlify:**
- Ve a tu proyecto en Netlify → "Deploys" → Haz clic en el último deploy
- Revisa los "Deploy logs" y comparte el error

**Error de base de datos:**
- Verifica que la `DATABASE_URL` esté correcta en Netlify
- Asegúrate de haber ejecutado las migraciones (Paso 6)

