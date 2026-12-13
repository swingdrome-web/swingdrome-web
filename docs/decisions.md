# Registro de decisiones

Decisiones técnicas y de proyecto de la web de Swingdrome, en formato ADR ligero: contexto, decisión y consecuencias.

- Las decisiones no se borran. Si una cambia, se marca como **Sustituida por ADR-XXX** y se añade una nueva.
- Las decisiones 001 a 015 se tomaron al arrancar el proyecto y se registraron todas el 2026-12-13.
- Estados posibles: **Propuesta**, **Aceptada**, **Sustituida**, **Descartada**.

## Índice

| Nº  | Decisión                                                  | Estado   |
| --- | --------------------------------------------------------- | -------- |
| 001 | Next.js con App Router y TypeScript                       | Aceptada |
| 002 | pnpm como gestor de paquetes                              | Aceptada |
| 003 | Prettier con el plugin de Tailwind                        | Aceptada |
| 004 | Tailwind v4 con tokens en `@theme`                        | Aceptada |
| 005 | shadcn/ui solo para componentes interactivos complejos    | Aceptada |
| 006 | Contenido en JSON y Markdown, separado del código         | Aceptada |
| 007 | Animaciones solo con CSS                                  | Aceptada |
| 008 | Diseño mobile-first                                       | Aceptada |
| 009 | Rutas estáticas por coro y 404 para lo demás              | Aceptada |
| 010 | Vercel Hobby con repo público en la organización del coro | Aceptada |
| 011 | Dominio en Wix, conectado al final                        | Aceptada |
| 012 | Vercel Web Analytics                                      | Aceptada |
| 013 | Flujo de Git: `main` es producción                        | Aceptada |
| 014 | Página "en construcción" sin indexar hasta el lanzamiento | Aceptada |
| 015 | `CLAUDE.md` versionado en el repo                         | Aceptada |

---

## ADR-001 · Next.js con App Router y TypeScript

- **Fecha:** 2026-12-13
- **Estado:** Aceptada

**Contexto.** Es una web informativa que tiene que posicionar bien en buscadores y crecer después (páginas por coro, conciertos).

**Decisión.** Next.js con App Router y TypeScript.

**Consecuencias.**

- El HTML se genera en el build, lo que es bueno para el SEO y la velocidad.
- Es el estándar del ecosistema React, con mucha documentación.
- La versión instalada (16.x) trae cambios respecto a versiones anteriores: hay que consultar la documentación de `node_modules/next/dist/docs/` (ver `AGENTS.md`).

## ADR-002 · pnpm como gestor de paquetes

- **Fecha:** 2026-12-13
- **Estado:** Aceptada

**Contexto.** `create-next-app` generó el proyecto con npm (`package-lock.json`).

**Decisión.** Usar pnpm. Se borra `package-lock.json` y se versiona `pnpm-lock.yaml`.

**Consecuencias.**

- Instalaciones más rápidas y que ocupan menos disco.
- Vercel detecta pnpm por el lockfile, sin configurar nada.
- No hay que mezclar gestores: nada de `npm install` en este repo.

## ADR-003 · Prettier con el plugin de Tailwind

- **Fecha:** 2026-12-13
- **Estado:** Aceptada

**Contexto.** Queremos un formato homogéneo y las clases de Tailwind en un orden predecible.

**Decisión.**

- Prettier con `prettier-plugin-tailwindcss`.
- La configuración va en `.prettierrc`, en la raíz del repo, con `tailwindStylesheet: "./app/globals.css"`.
- `pnpm-lock.yaml` está en `.prettierignore`.
- Script `pnpm format`.

**Consecuencias.**

- El `.prettierrc` tiene que estar en la raíz del repo, porque la ruta `tailwindStylesheet` es relativa a él. Al principio estaba en la carpeta padre y Prettier fallaba.
- ESLint (con `eslint-config-next`) no necesita `eslint-config-prettier`, porque sus reglas no tocan el formato.

## ADR-004 · Tailwind v4 con tokens en `@theme`

- **Fecha:** 2026-12-13
- **Estado:** Aceptada

**Contexto.** Hace falta escribir estilos rápido y mantener los colores y las fuentes en un solo sitio.

**Decisión.** Tailwind v4 con los tokens de diseño definidos en `@theme`, en `app/globals.css`.

**Consecuencias.**

- Cambiar un color o una fuente se hace en un único lugar.
- Los valores definitivos dependen de que se valide el diseño con el director. Hasta entonces son provisionales.

## ADR-005 · shadcn/ui solo para componentes interactivos complejos

- **Fecha:** 2026-12-13
- **Estado:** Aceptada

**Contexto.** Los componentes interactivos (menú desplegable, diálogos) son difíciles de hacer accesibles a mano.

**Decisión.** Usar shadcn/ui solo para los componentes interactivos complejos, como el `Sheet` del menú móvil. Los componentes de presentación se escriben a mano.

**Consecuencias.**

- La accesibilidad de lo interactivo queda resuelta.
- Solo se añaden dependencias cuando hacen falta.

## ADR-006 · Contenido en JSON y Markdown, separado del código

- **Fecha:** 2026-12-13
- **Estado:** Aceptada

**Contexto.** Los textos, los horarios y las sedes cambiarán más a menudo que el código.

**Decisión.** El contenido va en JSON, y los textos largos en Markdown, fuera de los componentes.

**Consecuencias.**

- Para cambiar un texto no hay que tocar componentes.
- Un JSON roto hace fallar el build, así que la web publicada no cambia y nunca se publica una versión rota.
- Mientras falte un dato, se deja un hueco `[PENDIENTE: …]` en vez de inventarlo.

## ADR-007 · Animaciones solo con CSS

- **Fecha:** 2026-12-13
- **Estado:** Aceptada

**Contexto.** El tono de la web pide algo de movimiento, pero el contenido tiene que verse siempre.

**Decisión.** Las animaciones se hacen solo con CSS (mejora progresiva).

**Consecuencias.** Si el JavaScript tarda o falla, el contenido sigue visible.

## ADR-008 · Diseño mobile-first

- **Fecha:** 2026-12-13
- **Estado:** Aceptada

**Contexto.** La mayoría de las visitas llegarán desde el móvil: Instagram, WhatsApp y los códigos QR de los carteles.

**Decisión.**

- Se diseña y se programa primero para unos 375 px de ancho, y después se amplía con `md:` y `lg:`.
- Áreas táctiles de 44 × 44 px como mínimo y texto base de 16 px o más.
- Nada importante depende del hover.
- Las imágenes van con `next/image` y `sizes`.

**Consecuencias.**

- No se "arregla el móvil" después con `max-width`.
- En cada pull request se revisa la web en un móvil real y en el modo dispositivo de las DevTools.

## ADR-009 · Rutas estáticas por coro y 404 para lo demás

- **Fecha:** 2026-12-13
- **Estado:** Aceptada

**Contexto.** Hay tres coros (Rock, Gospel y Akelarre) y cada uno merece su propia página.

**Decisión.**

- La portada está en `/` y cada coro en `/[coro]`, con `generateStaticParams`, `dynamicParams = false` y `generateMetadata` por coro.
- Las rutas que no existen devuelven un 404 con `app/not-found.tsx`. No se redirige a la portada.

**Consecuencias.**

- Las tres páginas se generan en el build.
- Las URLs que no existen son 404 de verdad, algo que los buscadores interpretan correctamente.

## ADR-010 · Vercel Hobby con repo público en la organización del coro

- **Fecha:** 2026-12-13
- **Estado:** Aceptada

**Contexto.** Hace falta un hosting gratuito con previews por rama. En el plan Hobby, Vercel solo despliega commits de otras personas si el repo es público.

**Decisión.**

- La cuenta de Vercel está a nombre del coro y entra con la cuenta de GitHub del coro.
- El repo es público, en la organización del coro.
- Cada push a `main` publica en producción, y cada rama tiene su preview.

**Consecuencias.**

- Nunca se suben secretos ni archivos `.env`.
- Las notas personales están en `.gitignore`.

## ADR-011 · Dominio en Wix, conectado al final

- **Fecha:** 2026-12-13
- **Estado:** Aceptada

**Contexto.** El dominio es del director y está registrado en Wix.

**Decisión.** Mientras tanto se usa la dirección `*.vercel.app`. El dominio se conecta al final con un registro A y un CNAME en Wix, sin tocar los registros de correo.

**Consecuencias.** El correo del dominio sigue funcionando igual.

## ADR-012 · Vercel Web Analytics

- **Fecha:** 2026-12-13
- **Estado:** Aceptada

**Contexto.** Queremos saber cuántas visitas hay y de dónde vienen, sin poner un banner de cookies.

**Decisión.** Vercel Web Analytics (`<Analytics />`), que no usa cookies.

**Consecuencias.** No hace falta banner de consentimiento. Se añade en la tarea `chore/seo-analytics`.

## ADR-013 · Flujo de Git: `main` es producción

- **Fecha:** 2026-12-13
- **Estado:** Aceptada

**Contexto.** Cada push a `main` se publica en el dominio.

**Decisión.**

- Se trabaja en ramas con los prefijos `feat/`, `fix/` y `chore/`, una por tarea, con su pull request.
- Los commits son pequeños, en inglés y siguen Conventional Commits.
- Hasta que exista el remoto, se trabaja en local sobre `main`.

**Consecuencias.**

- Cada rama tiene una preview en Vercel que se revisa antes de fusionar.
- Cuando exista el repo, las tareas pasarán a issues con un tablero de GitHub Projects.

## ADR-014 · Página "en construcción" sin indexar hasta el lanzamiento

- **Fecha:** 2026-12-13
- **Estado:** Aceptada

**Contexto.**

- El primer deploy en Vercel no puede mostrar la plantilla de Next.
- La web estará primero en `*.vercel.app`, y el dominio definitivo se conecta más tarde.
- Si Google indexa ya, al buscar "Swingdrome" podría salir durante semanas el texto provisional o la dirección de vercel.app.

**Decisión.**

- Una página "Próximamente" con datos ya confirmados: el nombre, los tres coros y las sedes.
- Enlaces a Instagram por coro, que se ocultan mientras falte la cuenta.
- Metadato `robots: { index: false, follow: false }` en el layout.
- No se usa `robots.ts` con disallow, porque impediría a Google leer el noindex y aun así podría indexar la URL.

**Consecuencias.** Hay que quitar el noindex al lanzar, en la tarea `chore/seo-analytics`.

## ADR-015 · `CLAUDE.md` versionado en el repo

- **Fecha:** 2026-12-13
- **Estado:** Aceptada

**Contexto.**

- `CLAUDE.md` da contexto a Claude Code sobre el proyecto, sus reglas y sus tareas.
- Estaba en la carpeta padre, fuera de git.

**Decisión.**

- Mover `CLAUDE.md` a la raíz del repo.
- Importar `AGENTS.md` (instrucciones que genera Next) con `@AGENTS.md`.
- Las notas personales (`APRENDIZAJE.md`, `CLAUDE-personal.md`, `SETUP-cuentas-y-despliegue.md`) se quedan fuera, en `.gitignore`.

**Consecuencias.**

- Cualquier persona que colabore tiene el mismo contexto.
- Como el repo es público, `CLAUDE.md` no puede contener secretos ni datos privados.
