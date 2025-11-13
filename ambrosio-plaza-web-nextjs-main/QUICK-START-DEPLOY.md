# 🚀 Inicio Rápido - Desplegar en Vercel

## Resumen de 5 Pasos

### 1️⃣ Preparar Prisma para Producción
```bash
npm run prepare:production
```

### 2️⃣ Subir a GitHub
```bash
git add .
git commit -m "Preparar para producción"
git push
```

### 3️⃣ Desplegar en Vercel
1. Ve a [vercel.com](https://vercel.com)
2. Inicia sesión con GitHub
3. "Add New Project" → Selecciona tu repo → "Deploy"

### 4️⃣ Crear Base de Datos PostgreSQL
En Vercel:
1. Pestaña "Storage" → "Create Database" → "Postgres"
2. Copia la `DATABASE_URL` automática
3. Ve a "Settings" → "Environment Variables"
4. Agrega `DATABASE_URL` (si no se agregó automáticamente)

### 5️⃣ Ejecutar Migraciones
```bash
# Instala Vercel CLI
npm i -g vercel

# Conecta tu proyecto
vercel link

# Ejecuta migraciones
vercel env pull .env.production
npx prisma migrate deploy
```

## ✅ ¡Listo!

Tu sitio estará en: `tu-proyecto.vercel.app`

---

**Para volver a desarrollo local:**
```bash
npm run prepare:development
```

**Guía completa:** Ver `DEPLOY.md`

