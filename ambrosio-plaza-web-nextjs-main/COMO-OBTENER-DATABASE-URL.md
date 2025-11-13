# 🔍 Cómo Obtener la URL de Conexión de Supabase

## Opción 1: Desde Settings → Database

1. En el menú izquierdo, haz clic en **⚙️ Settings** (el icono de engranaje)
2. Luego haz clic en **"Database"** en el submenú
3. Baja hasta encontrar una sección que diga:
   - **"Connection string"** O
   - **"Connection pooling"** O
   - **"Connection info"** O
   - **"Database URL"**

## Opción 2: Desde Project Settings

1. Haz clic en **⚙️ Settings** (engranaje) en el menú izquierdo
2. Haz clic en **"Project Settings"** (si aparece)
3. Luego haz clic en **"Database"**
4. Busca **"Connection string"** o **"Connection URI"**

## Opción 3: Desde la Página Principal del Proyecto

1. En la página principal de tu proyecto (donde ves el dashboard)
2. Busca un botón o enlace que diga **"Connect"** o **"Connection info"**
3. O busca un panel lateral que diga **"Project API keys"** o **"Database"**

## Opción 4: Usar la URL Manualmente

Si no encuentras el "Connection string", puedes construirla manualmente:

1. Ve a **Settings** → **General** (o **Project Settings**)
2. Busca:
   - **Project URL** o **Reference ID** (algo como: `abcdefghijklmnop`)
   - **Database Password** (la que creaste al crear el proyecto)
   - **Region** (algo como: `sa-east-1` o `us-east-1`)

3. La URL se construye así:
   ```
   postgresql://postgres.[PROJECT-REF]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres
   ```

   Reemplaza:
   - `[PROJECT-REF]` con tu Project Reference ID
   - `[PASSWORD]` con tu contraseña de base de datos
   - `[REGION]` con tu región

## Opción 5: Desde SQL Editor

1. En el menú izquierdo, haz clic en **"SQL Editor"**
2. Crea una nueva query
3. A veces aparece información de conexión ahí

## ¿Qué información necesitas?

Si no encuentras nada, dime qué ves en:
- **Settings** → **Database**
- **Settings** → **General** o **Project Settings**

O puedes tomar una captura de pantalla de lo que ves y te ayudo a encontrarlo.

