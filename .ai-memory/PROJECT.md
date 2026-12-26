# Memoria técnica — Miravalles Expedition
Actualizado: 2026-12-25. Instantánea verificada: master `4f5d5df02ee5d4565f582ef92cf89f6146532f31`.
Esta rama conserva herramientas y notas, **no** es la rama de producción. Comprobar el código actual antes de asumir que el mapa sigue vigente.

## Mapa de navegación
| Área | Archivos iniciales |
|---|---|
| Portada, navegación y estilos | src/app/page.js; src/app/layout.js; src/app/globals.css; src/components/sections/SiteHeader.js |
| Tours y datos públicos | src/lib/siteConfig.js; src/lib/services.js; src/app/tours/[tourId]/page.js; src/app/api/tours/route.js |
| Precios y disponibilidad | src/lib/pricing.js; src/lib/bookingRules.js; src/lib/timeSlots.js; src/app/api/availability/route.js |
| Reservas y confirmación | src/lib/bookingFlow.js; src/app/api/bookings/route.js; src/app/api/bookings/confirm/[token]/route.js; src/lib/emails.js |
| Pagos | src/lib/paypal.js; src/app/api/payments/paypal/; src/app/pagar/[bookingId]/page.js |
| Administración | src/app/admin/reservas/; src/lib/adminAuth.js; src/lib/adminBookings.js |
| Datos | src/lib/supabase.js; src/db/schema.sql; src/db/migrations/ |
| SEO | src/app/robots.js; src/app/sitemap.js; src/components/StructuredData.js |
| Validación | package.json; vitest.config.js; .github/workflows/ci.yml |

## Evidencia y restricciones
- Stack observado en package.json: Next.js 16.2.6, React 18, JavaScript, Tailwind, Supabase, Resend y Vitest.
- `.github/copilot-instructions.md` contiene referencias antiguas a Next.js 14 y Stripe; comprobar el código presente antes de seguir sus indicaciones.
- No se verificó que este HEAD sea exactamente el despliegue activo. No inferir el estado de producción ni configuración de servicios externos solo del repositorio.
- Comandos de comprobación definidos: npm run test, npm run lint, npm run build. Ejecutar los adecuados a cada tarea.
- Prioridad actual: reducir lecturas repetidas y ahorrar contexto. No modificar la web.
- No guardar información personal ni secretos en esta memoria: repositorio público.

## Recuperación en una sesión nueva
1. Leer AGENTS.md y esta ficha desde la rama ai-memory. Confirmar rama/HEAD del código objetivo.
2. Recuperar `scripts/ai-context.py` desde ai-memory al código objetivo sin fusionar ramas; ejecutarlo con Python 3.
3. `python3 scripts/ai-context.py find booking` o `find pricing`; `map` muestra un resumen de rutas.
4. Si existe Codebase Memory MCP, preferir una consulta enfocada al grafo; verificar snippets originales. Proyecto oficial: https://github.com/DeusData/codebase-memory-mcp. Versión portátil v0.13.0 validó arranque; indexado en el entorno remoto bloqueado por el permiso de socket del daemon. No instalar ganchos globales ni afirmar que el grafo existe.
5. En un entorno local compatible, descargar la distribución correcta desde Releases, verificar SHA-256, usar `codebase-memory-mcp cli index_repository --repo-path "$PWD" --mode fast --persistence true`; o configurar con `codex mcp add codebase-memory -- /ruta/al/binario` y reiniciar Codex. El índice local no se comparte automáticamente.
