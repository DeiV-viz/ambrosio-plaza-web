# 📚 Guía Paso a Paso - Desplegar en Netlify

## ¿Qué vamos a hacer?

Vamos a poner tu aplicación web en internet para que cualquiera pueda acceder con un enlace, en lugar de solo funcionar en tu computadora (localhost).

---

## PASO 1: Crear una Base de Datos en Internet

### ¿Por qué necesitamos esto?
Tu aplicación guarda información (usuarios, materias, eventos, etc.) en una base de datos. Actualmente usa SQLite que solo funciona en tu computadora. Para que funcione en internet, necesitamos una base de datos PostgreSQL en la nube.

### Cómo hacerlo:

1. **Abre tu navegador** y ve a: https://supabase.com

2. **Crea una cuenta:**
   - Haz clic en "Start your project" o "Sign up"
   - Puedes registrarte con tu email o con GitHub (más fácil)
   - Es **GRATIS**

3. **Crea un nuevo proyecto:**
   - Una vez dentro, haz clic en el botón verde "New Project"
   - Te pedirá:
     - **Organization**: Si es tu primera vez, crea una nueva (ponle tu nombre)
     - **Name**: Ponle `ambrosio-plaza-db` (o el nombre que quieras)
     - **Database Password**: **¡IMPORTANTE!** Crea una contraseña segura y **GUÁRDALA** en un lugar seguro (la necesitarás después)
     - **Region**: Elige la más cercana a ti (por ejemplo, si estás en Venezuela, elige "South America")
   - Haz clic en "Create new project"
   - Espera 2-3 minutos mientras se crea (verás una barra de progreso)

4. **Obtener la URL de conexión:**
   - Cuando termine, verás un dashboard
   - En el menú de la izquierda, haz clic en el icono de **⚙️ Settings** (configuración)
   - Luego haz clic en **"Database"** en el submenú
   - Baja hasta encontrar **"Connection string"**
   - Verás varias pestañas, haz clic en la pestaña **"URI"**
   - Verás algo como esto:
     ```
     postgresql://postgres.[PROJECT-REF]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres
     ```
   - **IMPORTANTE**: Reemplaza `[PASSWORD]` con la contraseña que guardaste en el paso 3
   - **Copia toda la URL completa** (con la contraseña ya reemplazada)
   - Guárdala en un archivo de texto o en algún lugar seguro

   **Ejemplo de cómo se vería:**
   ```
   postgresql://postgres.abcdefghijklmnop:MiPassword123@aws-0-sa-east-1.pooler.supabase.com:6543/postgres
   ```

✅ **¡Listo! Ya tienes tu base de datos en internet.**

---

## PASO 2: Subir tu Código a GitHub

### ¿Por qué necesitamos esto?
Netlify necesita acceder a tu código desde GitHub para poder desplegarlo.

### Cómo hacerlo:

1. **Abre tu terminal** (la misma que usaste antes)

2. **Verifica que estás en la carpeta correcta:**
   ```bash
   pwd
   ```
   Debería mostrar algo como: `/Users/deivysvizcaino/Desktop/ambrosio-plaza-web-nextjs-main`

3. **Verifica el estado de git:**
   ```bash
   git status
   ```
   Esto te mostrará qué archivos han cambiado

4. **Agrega todos los archivos:**
   ```bash
   git add .
   ```

5. **Haz un commit (guarda los cambios):**
   ```bash
   git commit -m "Preparar para desplegar en Netlify"
   ```

6. **Sube los cambios a GitHub:**
   ```bash
   git push
   ```
   
   Si te pide usuario y contraseña, úsalos. Si tienes problemas, avísame.

✅ **¡Listo! Tu código está en GitHub.**

---

## PASO 3: Crear una Cuenta en Netlify

1. **Abre tu navegador** y ve a: https://netlify.com

2. **Crea una cuenta:**
   - Haz clic en "Sign up"
   - Te recomiendo hacer clic en **"Sign up with GitHub"** (es más fácil)
   - Autoriza a Netlify a acceder a tus repositorios de GitHub

✅ **¡Listo! Ya tienes cuenta en Netlify.**

---

## PASO 4: Conectar tu Proyecto con Netlify

1. **En Netlify**, una vez que hayas iniciado sesión, verás un dashboard

2. **Haz clic en el botón grande "Add new site"** (o "Add new site" → "Import an existing project")

3. **Selecciona "Import an existing project"** o "Deploy with GitHub"

4. **Autoriza a Netlify** (si es la primera vez, te pedirá permisos)

5. **Busca tu repositorio:**
   - Verás una lista de tus repositorios de GitHub
   - Busca `ambrosio-plaza-web-nextjs-main` (o el nombre que tenga tu repo)
   - Haz clic en él

6. **Configuración del despliegue:**
   - Netlify detectará automáticamente que es un proyecto Next.js
   - Verás campos como:
     - **Branch to deploy**: Debería decir `main` o `master` (déjalo así)
     - **Build command**: Debería decir `npm run build` o estar vacío
     - **Publish directory**: Debería decir `.next` o estar vacío
   
   **IMPORTANTE**: Si los campos están vacíos o incorrectos:
   - **Build command**: Pon `prisma generate && npm run build`
   - **Publish directory**: Pon `.next`

7. **ANTES de hacer clic en "Deploy site"**, necesitas agregar la variable de entorno:
   - Haz clic en **"Show advanced"** o **"Advanced"** o busca **"Environment variables"**
   - Haz clic en **"New variable"** o **"Add variable"**
   - En **"Key"** o **"Variable name"**, escribe: `DATABASE_URL`
   - En **"Value"** o **"Variable value"**, pega la URL de Supabase que guardaste en el PASO 1
   - Asegúrate de que esté marcado para **Production**, **Preview** y **Development**
   - Haz clic en **"Add"** o **"Save"**

8. **Ahora sí, haz clic en "Deploy site"**

9. **Espera 2-5 minutos** mientras Netlify:
   - Descarga tu código
   - Instala las dependencias
   - Genera Prisma
   - Compila tu aplicación
   
   Verás una barra de progreso. **NO cierres la página.**

✅ **¡Listo! Tu sitio está desplegándose.**

---

## PASO 5: Verificar que el Despliegue Funcionó

1. **Cuando termine el build**, verás un mensaje de éxito

2. **Netlify te dará una URL** como: `https://tu-proyecto-12345.netlify.app`

3. **Haz clic en esa URL** o cópiala y ábrela en una nueva pestaña

4. **Deberías ver tu sitio web funcionando**

⚠️ **Si ves un error 404 o la página no carga**, no te preocupes, es normal. Necesitamos ejecutar las migraciones de la base de datos (PASO 6).

---

## PASO 6: Configurar la Base de Datos (Migraciones)

### ¿Qué son las migraciones?
Son los comandos que crean las tablas en tu base de datos (usuarios, materias, eventos, etc.)

### Cómo hacerlo:

1. **Abre tu terminal** nuevamente

2. **Instala Netlify CLI** (solo la primera vez):
   ```bash
   npm install -g netlify-cli
   ```
   O si prefieres usar pnpm:
   ```bash
   pnpm add -g netlify-cli
   ```

3. **Inicia sesión en Netlify desde la terminal:**
   ```bash
   netlify login
   ```
   - Se abrirá tu navegador
   - Autoriza a Netlify CLI
   - Vuelve a la terminal

4. **Conecta tu proyecto local con Netlify:**
   ```bash
   netlify link
   ```
   - Te preguntará si quieres usar el directorio actual, di que **sí**
   - Te mostrará una lista de tus sitios en Netlify
   - Selecciona el sitio que acabas de crear (usa las flechas y Enter)

5. **Descarga las variables de entorno:**
   ```bash
   netlify env:pull .env.production
   ```
   Esto descargará la `DATABASE_URL` que configuraste en Netlify

6. **Ejecuta las migraciones:**
   ```bash
   npx prisma migrate deploy
   ```
   Esto creará todas las tablas en tu base de datos de Supabase

7. **(Opcional) Carga datos iniciales:**
   ```bash
   npm run prisma:seed
   ```
   O si usas pnpm:
   ```bash
   pnpm prisma:seed
   ```
   Esto creará un usuario administrador por defecto (usuario: `admin`, contraseña: `admin123`)

✅ **¡Listo! Tu base de datos está configurada.**

---

## PASO 7: Verificar que Todo Funciona

1. **Abre la URL de tu sitio** en Netlify (la que te dieron en el PASO 5)

2. **Deberías ver:**
   - La página principal de tu aplicación
   - El logo de Ambrosio Plaza
   - El menú lateral funcionando

3. **Prueba hacer login:**
   - Ve a `/auth/login` (agrega esto a tu URL: `tu-sitio.netlify.app/auth/login`)
   - Usa las credenciales:
     - Usuario: `admin`
     - Contraseña: `admin123`
   - Deberías poder iniciar sesión

✅ **¡Felicidades! Tu sitio está en internet y funcionando.**

---

## 🆘 Si Algo Sale Mal

### El build falla en Netlify:
1. Ve a tu proyecto en Netlify
2. Haz clic en "Deploys"
3. Haz clic en el último deploy (el que falló)
4. Revisa los "Deploy logs"
5. Busca el error y compártelo conmigo

### La página muestra error 404:
- Es normal si no has ejecutado las migraciones (PASO 6)
- Ejecuta el PASO 6 y vuelve a intentar

### No puedo hacer login:
- Verifica que hayas ejecutado `npm run prisma:seed` (PASO 6, paso 7)
- Verifica que la `DATABASE_URL` esté correcta en Netlify

### Tengo otro error:
- Compárteme el mensaje de error completo
- Te ayudo a solucionarlo

---

## 📝 Resumen de URLs Importantes

- **Supabase**: https://supabase.com
- **Netlify**: https://netlify.com
- **Tu sitio**: `https://tu-proyecto-12345.netlify.app` (la URL que te da Netlify)

---

## ✅ Checklist Final

- [ ] Creé la base de datos en Supabase
- [ ] Guardé la URL de conexión de Supabase
- [ ] Subí mi código a GitHub
- [ ] Creé cuenta en Netlify
- [ ] Conecté mi proyecto con Netlify
- [ ] Agregué la variable `DATABASE_URL` en Netlify
- [ ] El build en Netlify terminó exitosamente
- [ ] Ejecuté las migraciones (`npx prisma migrate deploy`)
- [ ] Ejecuté el seed (`npm run prisma:seed`)
- [ ] Mi sitio funciona correctamente en internet

---

¿Tienes dudas en algún paso? Avísame y te ayudo. 😊

