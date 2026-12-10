# Nexto

**Nexto** es una app gratuita y de código abierto para hacer el seguimiento de tus postulaciones laborales: a qué ofertas aplicaste, en qué estado está cada una, tus entrevistas y qué CV mandaste. Sin planillas.

Este repositorio es el front, hecho con Next.js. La API está en [Carril-fol/nexto-api](https://github.com/Carril-fol/nexto-api).

## Funcionalidades

- **Postulaciones:**
  - vista de lista o tablero Kanban, con drag & drop y manejable con teclado;
  - búsqueda, filtros por estado y prioridad, y orden;
  - historial de cambios de estado de cada postulación;
  - exportación a Excel.
- **Entrevistas:** agendadas por postulación, con un botón para crear el evento en Google Calendar.
- **CVs:** subida de PDFs, descarga y asociación a cada postulación.
- **Estadísticas:** totales por estado y gráfico de postulaciones por semana.
- **Cuenta:** registro con verificación por mail, login con email o con Google, recuperación de contraseña, cambio de email y de contraseña, y borrado de cuenta.
- **Accesibilidad:** contrastes revisados, errores anunciados a lectores de pantalla, títulos por página y navegación con teclado.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router) y React 19
- [HeroUI](https://www.heroui.com) v3 y Tailwind CSS v4
- SWR y axios para los datos, zod para la validación de formularios
- dnd-kit para el tablero Kanban
- pnpm

## Cómo correrlo

Requisitos: Node.js, pnpm y la [API de Nexto](https://github.com/Carril-fol/nexto-api) corriendo.

1. Instalá las dependencias:
   ```bash
   pnpm install
   ```
2. Creá un `.env.local` con la URL de la API:
   ```bash
   NEXT_PUBLIC_API_URL="http://localhost:8000"
   ```
   El navegador no le pega directo a esa URL: Next la expone en `/backend` del mismo dominio del front, así la cookie de sesión funciona aunque la API esté en otro dominio. Se lee al hacer el build, así que si la cambiás hay que volver a desplegar.
3. Levantá el servidor de desarrollo en `http://localhost:3000`:
   ```bash
   pnpm dev
   ```

| Tarea | Comando |
|---|---|
| Desarrollo | `pnpm dev` |
| Build de producción | `pnpm build` y después `pnpm start` |
| Lint | `pnpm lint` |

## Estructura

```
app/(public)/           # landing, login, registro y páginas de verificación
app/(logged)/           # dashboard, entrevistas, CVs, estadísticas y configuración
app/features/<feature>/ # componentes, hooks, servicios, tipos y constantes de cada feature
app/components/         # componentes compartidos
app/lib/                # cliente de la API
proxy.ts                # redirige a login si no hay sesión
next.config.ts          # headers de seguridad (CSP)
```

## Licencia

[MIT](LICENSE)
