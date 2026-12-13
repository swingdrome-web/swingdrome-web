# CLAUDE.md · Web de Swingdrome

@AGENTS.md

Las decisiones del proyecto, con su contexto y sus consecuencias, están en [`docs/decisions.md`](docs/decisions.md).

## El proyecto

Web informativa de **Swingdrome**, el proyecto de coros que dirige Nacho Kerbüs, con tres coros: **Rock, Gospel y Akelarre**, en Madrid, Rivas-Vaciamadrid y Alcalá de Henares.

- **Para quién:** gente que quiere apuntarse.
- **Objetivo:** que se entienda qué es, ver los coros con sus horarios y escribir por WhatsApp para apuntarse.
- **Tono:** desenfadado y con humor. La idea de Nacho es que el "Swingdrome" es algo que se contagia y "tiene cura: cantar en coro" (dosis, pastillas, protocolo para entrar en el club).

## Estado actual

- Proyecto creado en local con `create-next-app`, en la rama `main`.
- **Todavía sin remoto.** Ya hay commits locales en `main` (setup inicial, pnpm, Prettier). El repo se creará vacío en la organización de GitHub del coro, cuando monte las cuentas con el director. Entonces se añadirá el remoto y se hará el primer push (pasos en `SETUP-cuentas-y-despliegue.md`, fuera del repo).
- Hasta entonces, se trabaja en local sobre `main`. Las ramas por tarea empiezan cuando exista el remoto.

## Diseño y contenido: pendientes

- El diseño (colores, tipografías, animaciones, orden de secciones) y los textos **aún no están validados con Nacho**.
- Hay una referencia provisional en el lienzo de Claude Design "Swingdrome · MVP" (página MVP 1, fondo oscuro, con versión móvil).
- No implementar colores, textos ni datos (horarios, sedes, precios) como definitivos sin confirmarlo. Si falta algo, dejar un hueco `[PENDIENTE: …]`.

## Despliegue

- **Vercel, plan Hobby,** con una cuenta a nombre del coro, que entra con la cuenta de GitHub del coro.
- **Repo público** en la organización de GitHub del coro; yo soy owner de la organización y trabajo con mi cuenta personal. Es público porque, en el plan Hobby, Vercel solo despliega commits de otras personas si el repo es público.
- Cada push a `main` publica en producción; cada push a otra rama crea una preview con su propia URL.
- **Dominio:** es del director y está en Wix. Se conecta al final con un registro A y un CNAME en Wix, sin tocar los registros de correo.
- Mientras tanto, la web se ve en la dirección gratuita `*.vercel.app`.

## Stack y decisiones

| Decisión                                                         | Por qué                                                                                                  |
| ---------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Next.js con App Router y TypeScript                              | El HTML se genera en el build, lo que es bueno para el SEO; es el estándar con React.                    |
| Tailwind v4 (tokens en `@theme`)                                 | Es rápido de escribir y los colores quedan centralizados.                                                |
| shadcn/ui solo para componentes interactivos complejos           | Por la accesibilidad. Los componentes de presentación los escribo yo.                                    |
| Contenido en JSON (y MD para textos largos), separado del código | Se cambian textos sin tocar componentes. Un JSON roto hace fallar el build y la web publicada no cambia. |
| Animaciones solo con CSS                                         | Si el JavaScript tarda o falla, el contenido sigue viéndose (mejora progresiva).                         |
| Despliegue en Vercel, plan Hobby                                 | El repo es público en la organización de GitHub del coro.                                                |
| Vercel Web Analytics                                             | No usa cookies, así que no hace falta banner de consentimiento.                                          |

## Rutas

- `/`: la portada.
- `/[coro]`: ruta dinámica para `rock`, `gospel` y `akelarre`.
  - `generateStaticParams` genera las tres páginas en el build.
  - `dynamicParams = false`.
  - `generateMetadata` da a cada página su título y su descripción.
- Las rutas que no existen devuelven un 404 con `app/not-found.tsx`. No se redirige a la portada.

## Mobile-first

La mayoría de las visitas llegarán desde el móvil: desde Instagram, WhatsApp y los códigos QR de los carteles. Por eso se diseña y se programa primero para unos 375 px de ancho, y después se amplía.

- **Tailwind ya es mobile-first.** Las clases sin prefijo valen para el móvil, y `md:` o `lg:` se aplican de ese ancho hacia arriba. No se "arregla el móvil" después con `max-width`.
- **Áreas táctiles de 44 × 44 px como mínimo,** y texto base de 16 px o más.
- **Rejillas de tarjetas:** una columna en el móvil y más columnas a partir de `md` o `lg`.
- **Menú:** en el móvil, un menú desplegable (el `Sheet` de shadcn), con el botón de contacto siempre visible.
- **En el móvil no hay hover.** Nada importante puede depender de él: las animaciones al pasar el ratón son un extra.
- **Imágenes con `next/image` y `sizes`,** para que el móvil no descargue fotos de tamaño de escritorio.
- **En cada pull request,** revisar en un móvil real y en el modo dispositivo de las DevTools.

## Tareas del MVP (una rama y una pull request por tarea)

1. `chore/setup-inicial`: Next, Tailwind, Prettier, este `CLAUDE.md` y el README. (Se hace en local sobre `main`, antes de tener remoto.)
2. `chore/pagina-en-construccion`: se fusiona con `main` para que el dominio muestre algo desde el principio.
3. `feat/layout-base`: cabecera, pie, fuentes y tokens.
4. `feat/contenido`: el JSON de los coros, los requisitos y los textos.
5. `feat/portada`: las secciones de la portada y sus animaciones.
6. `chore/seo-analytics`: metadatos, `sitemap.ts`, `robots.ts`, JSON-LD (`MusicGroup`) y `<Analytics />`.
7. **Lanzamiento:** fusionar con `main` y revisar en el móvil.

**Después del MVP:**

- `feat/pagina-coro`: la ruta `[coro]` por cada coro con su 404.
- conciertos desde Google Sheets (CSV publicado y `revalidate`);
- a validar con el director: galería, preguntas frecuentes con el precio...

## Flujo de trabajo

- `main` es producción: cada push a `main` se publica en el dominio. Se trabaja en ramas con los prefijos `feat/`, `fix/` y `chore/`.
- Tareas: de momento, en la lista "Tareas del MVP" de este archivo. Cuando exista el repo en la organización del coro, pasarán a issues con un tablero Kanban de GitHub Projects creado en la organización, y las pull requests llevarán Closes #N.
- Cada rama genera una preview en Vercel: revísala antes de fusionar.
- Commits pequeños y en inglés, que expliquen qué se ha hecho y por qué.

## No hacer

- No subir secretos ni `.env` (el repo es público).
- No inventar textos, datos o precios: si falta algo, un hueco `[PENDIENTE: …]`.
- No usar emojis en la interfaz: los iconos son SVG con `aria-hidden="true"`.
- No poner texto dentro de imágenes. Todas las imágenes llevan un `alt` descriptivo.
