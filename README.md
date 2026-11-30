# 📸 PhotosApp — Gestor de Álbumes y Fotos

PhotosApp es una aplicación web para **almacenar y organizar tus imágenes en álbumes y fotos**. Funciona como un álbum digital personal: puedes crear álbumes (por ejemplo, "Vacaciones 2026", "Familia", "Trabajo"), subir fotos a cada álbum y gestionarlas desde cualquier dispositivo a través del navegador.

Las imágenes no se guardan en el servidor, sino que se almacenan en la nube mediante **Cloudinary**, lo que mantiene el backend ligero y las imágenes siempre disponibles.

### 🧱 Stack

- **Frontend**: React + TypeScript (Vite) → desplegado en Netlify.
- **Backend**: Node.js + Express + TypeScript → desplegado en Render.
- **Base de datos**: PostgreSQL en Neon, gestionada con Prisma ORM.
- **Almacenamiento de imágenes**: Cloudinary.
- **Autenticación**: JWT con cookies httpOnly (accessToken + refreshToken).

---

## ⚠️ Importante: el backend en Render se "duerme"

El backend está desplegado en **Render**, en el **plan gratuito**. Esto significa que **Render apaga el servicio después de un período de inactividad** y lo vuelve a iniciar cuando recibe una petición. Ese primer arranque puede tardar **entre 30 y 60 segundos**.

Por eso, **antes de usar la aplicación**, el usuario debe:

1. Abrir la URL del backend en Render en una pestaña del navegador: