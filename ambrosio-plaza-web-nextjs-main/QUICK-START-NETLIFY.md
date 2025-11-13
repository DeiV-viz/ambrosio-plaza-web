# ⚡ Inicio Rápido - Netlify

## 5 Pasos Rápidos

### 1️⃣ Preparar Prisma
```bash
npm run prepare:production
```

### 2️⃣ Crear Base de Datos en Supabase
1. Ve a [supabase.com](https://supabase.com) → Crea cuenta
2. "New Project" → Completa los datos
3. Settings → Database → Copia "Connection string (URI)"
4. Reemplaza `[PASSWORD]` con tu contraseña

### 3️⃣ Subir a GitHub
```bash
git add .
git commit -m "Preparar para Netlify"
git push
```

### 4️⃣ Desplegar en Netlify
1. Ve a [netlify.com](https://netlify.com)
2. "Add new site" → "Import from Git" → Selecciona tu repo
3. En "Build settings", agrega variable de entorno:
   - **Key**: `DATABASE_URL`
   - **Value**: La URL de Supabase (del paso 2)
4. "Deploy site"

### 5️⃣ Ejecutar Migraciones
```bash
# Instala Netlify CLI
npm install -g netlify-cli

# Conecta y descarga variables
netlify login
netlify link
netlify env:pull .env.production

# Ejecuta migraciones
npx prisma migrate deploy
```

## ✅ ¡Listo!

Tu sitio: `tu-proyecto.netlify.app`

**Guía completa:** Ver `DEPLOY-NETLIFY.md`

