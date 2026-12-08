# Tri-Coach Web (Phase 2)

Read-only Next.js dashboard for Supabase coaching data.

## Setup

```bash
cd apps/web
cp .env.example .env.local
npm install
npm run dev
```

## Deploy (Vercel)

Set environment variables:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

No Garmin credentials on Vercel — data comes from Supabase only.

## Versión y cambios

- **Versión actual**: `0.7.1`
- **Novedades en 0.7.1**: tarjetas Mes y Mes anterior en Inicio (Hoy).
- **Novedades en 0.7.1 (T-0046)**: migración del proveedor LLM del Coach a Meta Muse (`meta-muse-spark`, insignia `Meta Muse · Spark`) configurable por entorno (`META_MUSE_API_KEY`, `META_MUSE_BASE_URL`, `META_MUSE_MODEL`) y habilitación del flujo directo `MVP_USER_ID` (`Bearer mvp-direct`) en `/api/chat` con contexto real de Garmin sin exigir login OTP previo.
- **Novedades en 0.6.0 (T-0045)**: incorporación de indicadores de potencia de ciclismo en el colector Python (`FTP`, `W/kg`, `avg_power`, `norm_power`, `max_power`, `IF`, `TSS` y cadencia), visualización en `LastActivityCard` y nueva ruta `/potencia` en el menú lateral con las 7 Zonas de Potencia de Coggan (`Z1`–`Z7`) y prescripción de vatios objetivo para Reto Letras e Ironman 70.3 Cartagena.
- **Novedades en 0.5.5 (T-0044)**: rediseño interactivo de `PreparationChart` en `/retos` con selector de horizonte temporal (zoom corto, medio y temporada completa), filtro por reto sincronizado con tabla, inspector interactivo con crosshair y tarjeta de detalle en vivo, área suave con degradado sin saturación de círculos, resolución del recorte derecho en valores proyectados y mini barras de progreso.
- **Novedades en 0.5.4 (T-0043)**: rediseño y centrado estilo Hero de `CoachChat` en panel principal (max-width 760px, saludo `Hola Diego, ¿cómo te ayudo?`, acciones rápidas y retiro de recorte 28vh) e impresión de versiones actual y anterior con fechas de despliegue en barra lateral (`DashboardNav`).
- **Novedades en 0.5.3 (T-0040)**: privacidad estricta de logs en GitHub Actions (DEC-004), trazabilidad de fuente de tokens (supabase / b64_fallback), logging y resiliencia en scripts de autenticación (REQ-005) y script de despliegue en Vercel para apps/web.
- **Novedades en 0.5.2 (T-0039)**: lint y formato del código Python de Tri-Coach limpios con ruff 0.17.1 para que el CI vuelva a ejecutar pytest; sin cambios de comportamiento.
- **Novedades en 0.5.1 (SPEC-004)**:
  - **Corrección de desborde métricas en TodayCard**: Cuadrícula con `repeat(auto-fit, minmax(7.5rem, 1fr))`, contención flexible `min-width: 0; overflow: hidden;` en celdas, y quiebre tipográfico seguro `overflow-wrap: break-word` que previene cualquier desborde horizontal de la celda de Puntuación de Sueño (`scrollWidth <= clientWidth`) en resoluciones de 375px a 1600px.
  - **Acceso prioritario y compacto a CoachChat en Inicio**: Reubicación de `CoachChat` inmediatamente tras el encabezado de página y antes de `TodayCard`, con altura acotada a ~25vh (`max-height: 28vh`, `min-height: 180px`), compositor compacto de 2 filas y scroll vertical interno en historial.
  - **Historial sincronizado y respaldo local inmediato**: Sincronización reactiva del `accessToken` JWT en `CoachConversationViewModel` vía `setAccessToken(token)`, unificación deduplicada de conversaciones remotas y locales supervivientes de `localStorage` (`mergeConversations`), fallback local ante fallos de conexión o 401, y persistencia inmediata con `upsertChat` al enviar y recibir mensajes.
- **Novedades en 0.5.0 (SPEC-003)**:
  - **Recomendaciones accionables de ciencia deportiva**: Alertas en «Qué atender» basadas en modulación parasimpática (HRV), cronobiología y deuda de sueño, recarga de Body Battery y ratio de carga aguda:crónica (ACWR < 1.3 de Gabbett).
  - **Tarjeta «Macrociclo» en 4 bloques**: Definición conceptual, momento y fase actual (con techo de FC y duración máxima), pauta práctica de optimización y fecha de culminación en formato `es-CO` con cuenta regresiva a hitos mayores (mmB 2027, Reto Letras 2027, Ironman 70.3 Cartagena 2027).
  - **Nueva ruta dedicada `/tendencia`**: Acceso desde el menú lateral `DashboardNav`, barra proporcional de distribución de zonas (verde, amarillo, rojo), resumen mensual consolidado y tabla de evolución de los últimos 30 días con números tabulares (`tabular-nums`) y diseño centrado responsive (ADR-003).
- **Regla SemVer**: Este proyecto sigue versionado semántico ([SemVer](https://semver.org/lang/es/)) unificado para todo el ecosistema Tri-Coach (aplicación web, recolector Python, workflows de GitHub Actions y esquema Supabase). La versión se incrementa en **MINOR** (0.x.0) para Pull Requests con nuevas funcionalidades o módulos, y en **PATCH** (0.x.y) para correcciones y parches.
- **Historial de cambios**: Consulta [CHANGELOG.md](./CHANGELOG.md) para el detalle de cambios por versión.
