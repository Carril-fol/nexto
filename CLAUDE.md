# NEXTO (front)

Front de Nexto: una aplicación para trackear las postulaciones de usuarios. Consume la API `nexto-api` (FastAPI).
Stack: Next.js 16 (App Router, Turbopack), React 19, TypeScript, HeroUI v3, Tailwind CSS v4, axios, SWR, react-hook-form + zod, motion, pnpm.

## Comandos
- Instalar: `pnpm install`
- Desarrollo: `pnpm dev` (http://localhost:3000)
- Build: `pnpm build`
- Lint: `pnpm lint`
- Tipos: `pnpm exec tsc --noEmit`

Los imports usan el alias `@/` desde la raíz del repo (`@/app/...`).

## Estructura
- `app/layout.tsx`: layout raíz (fuentes, `Providers`, `Footer`)
- `app/providers.tsx`: providers de cliente (`MotionConfig`, `ToastProvider` de HeroUI)
- `app/(public)/`: páginas sin sesión: landing (`page.tsx`), `auth/login`, `auth/register`, `auth/forgot-password`, `auth/google/callback`, `verify-email`, `reset-password`, `confirm-email`
- `app/(logged)/`: páginas con sesión, con `layout.tsx` compartido (sidebar): `dashboard` (postulaciones), `dashboard/curriculums`, `dashboard/interviews`, `dashboard/stats` y `configurations`
- `app/features/<feature>/`: `auth`, `users`, `postulations`, `curriculums`, `interviews`, `stats`, `landing`
- `app/components/`: componentes compartidos entre features (`SidebarLogged`, `NavbarUnlogged`, `FormTextField`, `FormSelectField`, `FilterSelect`, `Logo`, `Footer`)
- `app/lib/api.ts`: instancia de axios (`baseURL`, `withCredentials`), interceptor de 401 y tipo `Page<T>`
- `proxy.ts`: protección de rutas por cookie (en Next 16 reemplaza a `middleware.ts`)
- `app/globals.css`: Tailwind v4 y tokens de diseño (`@theme`)

## Composición de una feature
Archivos por rol dentro de `app/features/<feature>/`:
- `<feature>.services.ts`: llamadas a la API con `api` y mapeo de errores HTTP a mensajes para el usuario (clase `<Feature>Error extends Error`)
- `<feature>.schema.ts`: schemas zod de los formularios y sus tipos (`z.infer`)
- `<feature>.constants.ts`: constantes de la feature (prefijo de la API, límites, tamaños de página, labels, contenido estático). Las clases de Tailwind y las `Variants` de motion de un solo componente quedan en ese componente
- `<feature>.utils.ts`: funciones de formato (solo si hacen falta)
- `<feature>.type.ts`: tipos de los parámetros. Una función que recibe más de un parámetro (service, hook o props de un componente) recibe un solo objeto tipado acá (`getPostulations({ limit, offset, q }: GetPostulationsParams)`). Los tipos de datos (`Postulation`, `Curriculum`, `Me`) quedan en su schema o service
- `hooks/use<Algo>.ts`: estado y lógica (react-hook-form, SWR, submit, manejo de errores)
- `components/<Algo>.tsx`: UI; consumen un hook y no llaman a la API directo

Flujo: page → component → hook → services → `api`. Solo los services hablan con la API.
Las pages solo arman títulos y secciones (el sidebar, el centrado, los márgenes y el ancho máximo los pone `(logged)/layout.tsx`) y componen componentes de features.

## API y datos
- URL base: `/backend`, que `next.config.ts` reescribe a `NEXT_PUBLIC_API_URL` (fallback `http://0.0.0.0:8000`). Así la cookie de sesión queda en el dominio del front, aunque la API esté en otro (Render). Cada service define su prefijo (`/auth/api/v1`, `/users/api/v1`, `/applications/api/v1`, `/curriculums/api/v1`, `/interviews/api/v1`, `/stats/api/v1`).
- En el front las postulaciones se llaman `postulations`; en el backend son `applications`.
- Lecturas con SWR y claves fijas compartidas: `"me"` (`useMe`), `"curriculums"`, `"postulations-count"`, `["postulations", term, status, priority, sort, page]`, `["postulation-history", id]`, `["interviews", applicationId]`, `"interviews"` (todas, separadas en próximas y anteriores), `"stats"`. `revalidateOnFocus: false` está puesto global en `providers.tsx` (`SWRConfig`). Tras una mutación, `mutate()` de esa clave.
- Los errores del backend llegan como `detail` (string, p. ej. `LOGIN_BAD_CREDENTIALS`, o `{ code, reason }`). Se traducen a mensajes en el service; los hooks los muestran con `form.setError("root", ...)` o un estado de error.
- Las validaciones de zod copian los límites del backend (largos, reglas de contraseña) para responder antes; el backend sigue siendo la fuente de verdad.

## Sesión y autenticación
- La sesión es la cookie `tracker_auth` (HttpOnly) que setea el backend; axios la manda con `withCredentials`.
- `proxy.ts` solo revisa que la cookie exista: sin cookie, `/dashboard` y `/configurations` redirigen a `/auth/login`; con cookie, `/auth/*` redirige a `/dashboard`.
- Si la API responde 401 (cookie vencida o inválida), el interceptor de `api.ts` navega a `/auth/login?session=expired` y `proxy.ts` borra la cookie (al ser HttpOnly, solo el servidor puede). Las llamadas a `/auth/*` quedan fuera del interceptor.
- Usuario logueado: `useMe()` (`app/features/users/hooks/useMe.ts`).
- Google: el backend redirige a `/auth/google/callback`, que reenvía `code` y `state` al callback de la API. El host del front y el de la API tienen que coincidir (`localhost` vs `127.0.0.1`) o la cookie CSRF de OAuth no viaja.
- Links de mails del backend: `/verify-email?token=...`, `/reset-password?token=...` y `/confirm-email?token=...` (cambio de email; no pide sesión).

## UI
- Componentes de HeroUI v3 (`Button`, `Form`, `Modal`, `Dropdown`, `TextField`...). Los campos de formularios van con `FormTextField` / `FormSelectField` (react-hook-form `Controller`). Para selects fuera de un formulario (filtros, cambios en línea) usar `FilterSelect`.
- Colores y fuentes con los tokens de `globals.css`: `bg-nx-bg`, `bg-nx-surface` (tarjetas), `bg-nx-subtle`, `hover:bg-nx-hover`, `text-nx-text`, `text-nx-muted`, `border-nx-line`, `font-heading`. Acento violeta (`bg-violet-700`), acciones destructivas en rojo.
- Modo oscuro con `next-themes` (clase `.dark` en `<html>`, paleta gris azulada: fondo gray-900, tarjetas gray-800, bordes gray-700; sigue al sistema hasta que el usuario elige con el switch de Configuración → Apariencia). Los tokens `nx-*` se redefinen en `.dark`, así que no usar grises ni blanco/negro fijos (`bg-white`, `text-gray-500`): usar los tokens. En oscuro las superficies (sidebar, tablas, tarjetas) se separan con `border-nx-line`. Los colores con tono (texto violeta, rojo, de estados) llevan su variante `dark:` (`text-violet-700 dark:text-violet-400`). `dark:` solo mira la clase `.dark` (redefinido en `globals.css`; el de HeroUI también seguía al sistema).
- Piezas de diseño compartidas en `globals.css` como `@utility` (no clases sueltas): `btn-primary`, `btn-cancel`, `btn-danger`, `alert-success`, `alert-error`, `nx-link`, `field-label`, `page-title`, `auth-shell`, `auth-card`, `auth-title`. Se extienden inline en el componente (`btn-primary flex-1`). Solo se extrae una combinación que se repite y tiene significado (un botón, una alerta); las de layout (`flex flex-col gap-4`) quedan inline. Antes de crear una, revisar que el nombre no choque con una utilidad de Tailwind ni con una clase de HeroUI (por eso `nx-link` y no `link` ni `text-link`).
- Confirmaciones destructivas en un `Modal` (ver `DeleteFormPostulation`, `DeleteAccountForm`).
- Textos de la UI en español rioplatense (voseo: "Ingresá", "Revisá"). Comentarios del código en inglés.
- Páginas que leen la URL en el cliente (`window.location.search` en un efecto o handler) evitan `useSearchParams`; los efectos de un solo uso llevan un `useRef` como guarda por el doble render de StrictMode.

## Reglas
- Variables de entorno en `.env*` (ignorados por git). Nunca leerlos ni modificarlos.
- Ningún componente llama a la API directo: siempre por un service.
- No mostrar mensajes crudos del backend ni errores de axios: mapearlos a un texto claro en el service.
- Formularios que piden un mail (reenvío de verificación, recuperar contraseña) muestran el mismo mensaje exista o no la cuenta.
