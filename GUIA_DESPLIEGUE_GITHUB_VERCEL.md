# 🚀 GUÍA PASO A PASO: SUBIR A GITHUB Y DESPLEGAR EN VERCEL (SIGCA v2)

Esta guía te explica cómo subir este proyecto completo a un **nuevo repositorio en GitHub** y conectarlo con **Vercel** para un nuevo despliegue aislado, sin alterar tu sitio ni despliegue actual.

---

## 📋 Requisitos Previos

1. Tener el archivo `SIGCA-v2-completo.zip` generado o la carpeta `SIGCA-main`.
2. Una cuenta en [GitHub](https://github.com).
3. Una cuenta en [Vercel](https://vercel.com) (iniciando sesión preferentemente con GitHub).
4. El proyecto Supabase activo.

---

## PASO 1: Subir el Código a un Nuevo Repositorio en GitHub

1. Descomprimí `SIGCA-v2-completo.zip` en tu computadora (o usá la carpeta `SIGCA-main`).
2. Abrí la terminal (o PowerShell / Git Bash) dentro de esa carpeta.
3. Inicializá un nuevo repositorio Git e ingresá tus comandos:
   ```bash
   git init
   git add .
   git commit -m "feat: SIGCA v2 - Proyecto Completo listo para producción"
   ```
4. Ingresá a [GitHub -> New Repository](https://github.com/new).
   - **Repository name:** `sigca-v2` (o el nombre que prefieras).
   - **Visibilidad:** Privado o Público según tu preferencia.
   - **Importante:** NO tildes "Add a README file" ni ".gitignore" porque el proyecto ya los incluye.
   - Hacé clic en **Create repository**.
5. Vinculá y subí el código usando los comandos que te provee GitHub:
   ```bash
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/sigca-v2.git
   git push -u origin main
   ```

---

## PASO 2: Configurar la Base de Datos en Supabase

1. Entrá a tu panel de [Supabase](https://supabase.com/dashboard).
2. Seleccioná tu proyecto (o creá uno nuevo si querés aislamiento total).
3. Dirigite a la pestaña **SQL Editor** en el menú lateral izquierdo.
4. Hacé clic en **New query**, copiá todo el contenido del archivo `sql/sigca_esquema_completo_v2.sql` y pegalo en el editor.
5. Presioná **Run**. Esto creará todas las tablas (`usuarios`, `afiliaciones`, `empresas`, `biblioteca_documentos`, `fs_cursos`, etc.), las funciones de seguridad RLS y los datos iniciales de prueba.

---

## PASO 3: Crear el Nuevo Despliegue en Vercel

1. Ingresá a [Vercel Dashboard](https://vercel.com/dashboard).
2. Hacé clic en el botón **Add New...** -> **Project**.
3. Seleccioná tu repositorio de GitHub `sigca-v2` y hacé clic en **Import**.
4. En la pantalla de configuración del proyecto:
   - **Framework Preset:** Next.js (se detecta automáticamente).
   - Desplegá la sección **Environment Variables** e ingresá:
     - `NEXT_PUBLIC_SUPABASE_URL` = (Tu URL de Supabase de Settings -> API)
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = (Tu clave Anon Key de Settings -> API)
     - `SUPABASE_SERVICE_ROLE_KEY` = (Tu Service Role Key de Settings -> API)
5. Hacé clic en **Deploy**.

Vercel construirá la aplicación en 1 o 2 minutos y te otorgará una URL nueva (ejemplo: `https://sigca-v2.vercel.app`), **totalmente independiente de tu despliegue anterior**.

---

## 🛠️ Mantenimiento Futuro
Cada vez que realices una mejora en tu código local y hagas `git push origin main`, Vercel actualizará automáticamente la nueva aplicación en producción.
