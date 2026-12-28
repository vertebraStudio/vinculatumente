# Infraestructura y despliegue — Vincula Tu Mente

Documentación operativa del proyecto: cómo está alojado, cómo se despliega, cómo
se gestionan dominios, CMS y accesos. Complementa a `HANDOFF.md` (que describe el
stack, el diseño y el árbol de ficheros).

> Web de **María Villalba López**, psicóloga y sexóloga (Nº Col. M-43581).
> Dominio principal: **https://vinculatumente.es**

---

## 1. Resumen en una tabla

| Capa | Detalle |
|------|---------|
| Framework | Next.js 16.2 (App Router) + React 19, en JavaScript |
| CMS | Keystatic — `local` en desarrollo, `cloud` en producción |
| Contenido | `.mdoc` en `src/content/posts/` (versionado en Git) |
| Repositorio | github.com/vertebraStudio/vinculatumente · rama `main` |
| Hosting | Vercel · equipo **vertebraStudio** · plan Hobby (gratis) |
| Registrador dominio | IONOS (cuenta de la clienta) |
| Dominio principal | `vinculatumente.es` |
| Redirecciones | `vinculatumente.com` → 308 → `vinculatumente.es` |
| Correo | Buzones IONOS (registros MX intactos en el DNS) |
| Despliegue | Automático: `git push` a `main` → build y publicación en Vercel |
| Coste | 0 € (Vercel Hobby + Keystatic Free) |

---

## 2. Flujo de despliegue

1. Se hace `git push` a la rama `main` del repo `vertebraStudio/vinculatumente`.
2. Vercel detecta el push, aligera las fotos del blog (ver §7) y ejecuta
   `next build`.
3. Si el build pasa, publica automáticamente en producción (`vinculatumente.es`).
4. Cada rama/PR genera además un *preview deployment* con URL propia.

No hay pasos manuales. No se sube nada por FTP.

---

## 3. Dominios y DNS (IONOS)

Los dominios están en la cuenta de **IONOS** de la clienta. El DNS apunta a Vercel.

### Registros que importan (en `vinculatumente.es` y `vinculatumente.com`)

| Tipo | Host | Valor | Para qué |
|------|------|-------|----------|
| A | `@` | `216.198.79.1` | Apunta la web a Vercel |
| MX / TXT / CNAME (mail) | varios | `*.ionos.es` / `*.ionos.com` | **Correo — NO tocar** |

- El registro **A** es el que conecta el dominio con Vercel. Antes apuntaba al
  "Default Site" de IONOS (`217.160.0.23`); se cambió a la IP de Vercel.
- Los registros de **correo** (MX, SPF, DKIM, DMARC, autodiscover) se dejan
  como están: gestionan los buzones de IONOS. Tocarlos rompería el email.
- `vinculatumente.com` tiene el mismo registro A y en Vercel está configurado
  como **redirección 308** a `vinculatumente.es`.
- `vinculatumente.org` y `vinculatumente.store` están comprados pero **sin usar**
  (no apuntan a nada; se pueden dejar así o redirigir en el futuro).

### SSL

Lo emite y renueva **Vercel automáticamente** (Let's Encrypt). No hay que
gestionar certificados en IONOS.

---

## 4. CMS (Keystatic)

### Cómo decide el modo (local vs cloud)

En `keystatic.config.jsx`:

```js
const storage =
  process.env.NODE_ENV === 'development'
    ? { kind: 'local' }   // next dev → escribe en src/content/posts/
    : { kind: 'cloud' };  // producción → Keystatic Cloud
```

> **Importante:** el modo se decide con `NODE_ENV`, **no** con una variable propia.
> `NODE_ENV` es de las pocas variables que Next.js incrusta también en el bundle
> del navegador, así que **cliente y servidor resuelven siempre el mismo modo**.
> Si se usa una variable propia sin prefijo `NEXT_PUBLIC_` (como hacía antes
> `KEYSTATIC_STORAGE_KIND`), el navegador la ve como `undefined`, queda en modo
> `local`, pide `/api/keystatic/tree` y el servidor (en `cloud`) responde 404 →
> error *"Unable to load collection"*. Ver sección 7.

### Keystatic Cloud

- Proyecto: **`vincula-tu-mente/vinculatumente`** en https://keystatic.cloud
- Equipo: **Vincula tu mente** (plan Free: hasta 3 usuarios, proyectos ilimitados)
  - Se usa un equipo propio por clienta para aislar accesos: el acceso en
    Keystatic Cloud es a nivel de equipo, no de proyecto. Cada clienta se invita
    solo a su equipo. El equipo interno `Vertebra Studio` queda para gestión.
- GitHub App "Keystatic Cloud" instalada sobre el repo con permiso de
  lectura/escritura de código. Es la que hace los commits cuando alguien edita
  desde el CMS (los editores **no** necesitan cuenta de GitHub).
- URL del panel: **https://vinculatumente.es/keystatic**

### Dar acceso a un editor (p. ej. la clienta)

1. keystatic.cloud → equipo **Vincula tu mente** → pestaña **Users** → invitar por email.
2. La persona acepta la invitación y crea su cuenta (email o GitHub).
3. Entra en `vinculatumente.es/keystatic` → **Sign into Cloud** → a editar.

Al guardar un post se hace un commit al repo y Vercel redespliega solo en ~1-2 min.

---

## 5. Variables de entorno (Vercel)

Con el modo por `NODE_ENV`, **en producción no hace falta ninguna variable de
Keystatic**. Las que hay en Vercel son inofensivas (legado) y se pueden borrar:

| Variable | Estado |
|----------|--------|
| `KEYSTATIC_STORAGE_KIND` | **Ya no se usa** (lo sustituye `NODE_ENV`) |
| `KEYSTATIC_CLOUD_PROJECT` | No se lee (el proyecto está fijo en el config) |
| `KEYSTATIC_SECRET` | Solo aplica al modo `github`, no al `cloud` |

En **desarrollo local** tampoco hace falta nada: Keystatic usa storage local.

---

## 6. Desarrollo local

```bash
npm install
npm run dev        # http://localhost:3000
```

- CMS local en `http://localhost:3000/keystatic` (escribe en `src/content/posts/`).
- Los cambios de contenido en local se suben con un commit normal a `main`.

---

## 7. Notas de configuración (por qué está así)

- **`next.config.js` NO usa `trailingSlash`.** Las rutas de API de Keystatic
  (`/api/keystatic/tree`, `/blob`, …) se piden **sin** barra final; con
  `trailingSlash: true` devolvían 404. Además los `canonical` del sitio ya van
  sin barra, así que quitarlo deja las URLs públicas coherentes.
- **`outputFileTracingIncludes`** incluye `src/content/**` en el bundle
  serverless de Vercel; sin esto el reader no encuentra los posts en producción.
- El panel `/keystatic` está marcado **noindex** y sin el chrome del sitio.
- **Canonical en `layout.js` = `"./"`** (igual que `openGraph.url`). Next lo
  resuelve contra la ruta de cada página. No poner la URL de la home: hasta
  oct-2026 estaba así y las páginas sin canonical propio (terapias, contacto,
  legales) se declaraban duplicadas de la portada y Google no las indexaba.
- **`StyledJsxRegistry` envuelve el `<body>` en `layout.js`. No quitarlo.**
  Sin él, los `<style jsx>` no van en el HTML del servidor: la web se pinta
  sin estilos y todo salta al cargar el JS (CLS 1,0 en la home).
- **Imágenes siempre con `next/image`**, nunca `<img>` ni `background-image`
  con rutas de `/public/media`: esas se sirven tal cual y no pasan por la
  optimización de Vercel.
- **Peso de las fotos de `public/`.** Vercel guarda 30 días cada versión
  publicada, con la carpeta `public` entera, así que cada foto pesada cuenta
  una vez por publicación. En dic-2026 se redujeron las de más de 0,5 MB (la
  carpeta pasó de 110 a 21 MB). Al añadir una a mano: JPEG de calidad 82 y,
  como mucho, 2000 px de ancho si es horizontal o 1600 px si es vertical.
- **Las fotos que se suben desde el CMS se aligeran solas al publicar.**
  `vercel.json` hace que Vercel ejecute `scripts/comprimir-fotos.mjs` antes de
  compilar: pasa a esas mismas medidas los JPEG de más de 0,5 MB de
  `public/media/blog`. Solo cambia la copia que se publica: el repo y el CMS
  conservan la original, y `npm run build` en local no toca nada. Si el guion
  falla, la web se publica igual con las fotos originales; el detalle sale en
  el registro de compilación de Vercel. Cada foto pesada añade unos 0,3 s a
  cada publicación: si algún día se nota, basta con ejecutarlo una vez en local
  y subir las fotos ya reducidas.
- **Posts borrados/renombrados → `redirects()` en `next.config.js`.** Si se
  borra o se cambia el slug de un post ya publicado, añadir ahí la redirección
  al post vigente para no dejar un 404.

---

## 8. Escenario futuro: ¿y si la clienta quiere el hosting en IONOS?

El **hosting incluido en los planes básicos de IONOS** (MyWebsite / hosting
compartido PHP) **no puede ejecutar esta web**: Next.js necesita un entorno Node
con funciones serverless. Opciones reales, de más a menos recomendable:

1. **Dejarlo como está (recomendado).** El dominio ya es suyo (IONOS) y el
   hosting en Vercel es gratis. No paga de más.
2. **Traspasar el proyecto de Vercel a una cuenta propia de la clienta.** Si
   quiere ser dueña también del hosting, se transfiere el proyecto Vercel a su
   cuenta (sigue gratis) y su dominio ya apunta ahí.
3. **IONOS Deploy Now.** Producto de IONOS que despliega apps Next.js desde
   GitHub (similar a Vercel). Se conecta el repo, se ponen las variables y se
   cambia el DNS. Factible, aunque Vercel es más fino para Next.js.
4. **Exportar estático a IONOS.** Técnicamente posible pero se pierde la
   automatización (reconstruir y subir a mano en cada cambio) y complica el CMS.
   **No recomendado.**

En corto: lo actual es lo profesional; la vía natural para que ella "se apropie"
del proyecto es el **punto 2**, no mover el hosting a IONOS.

---

## 9. Accesos / cuentas implicadas

- **GitHub:** `vertebraStudio/vinculatumente` (**público**, cuenta personal, no organización).
  No contiene secretos. Ojo antes de pasarlo a privado: en Vercel Hobby los
  repos privados exigen que el autor del commit sea el dueño del equipo, y los
  commits del bot de Keystatic (los posts de María) podrían dejar de desplegar.
  GitHub Pages no se usa: el workflow se borró en oct-2026 y Pages debe estar
  desactivado en Settings → Pages.
- **Vercel:** equipo `vertebraStudio`, proyecto `vinculatumente`.
- **Keystatic Cloud:** equipo `Vincula tu mente`, proyecto `vincula-tu-mente/vinculatumente`
  (equipo propio de la clienta). El equipo `Vertebra Studio` queda para gestión interna.
- **IONOS:** cuenta de la clienta (dominios + correo).
- **Secretos:** el `KEYSTATIC_SECRET` generado se guardó en el gestor de
  contraseñas (referencia interna de Vertebra Studio).
