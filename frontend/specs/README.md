# Frontend Specs - Dashboard financiero

Este directorio define el contrato de datos y la especificacion funcional para 3 features frontend.
No incluye implementacion React ni llamadas HTTP reales.

## Verificacion de contrato API

Los endpoints y shapes fueron verificados contra el backend del proyecto (FastAPI en `backend/app/routes.py`), que es la misma fuente usada por `/docs`.

## Archivos incluidos

- `api-types.ts`: tipos de respuesta de API.
- `param-types.ts`: tipos de query params de las funcionalidades.
- `components.md`: especificacion de componentes, props y reglas de render.

## Funcionalidad 1 - Filtro de rango de fechas

Objetivo:

- Filtrar todos los datos del dashboard principal por `start_date` y `end_date` opcionales.
- Mostrar rango disponible de fechas para guiar al usuario.

Endpoints consumidos:

- `GET /api/metrics/facets`
- `GET /api/metrics` (con extension de filtros de fecha ya soportada)
- `GET /api/metrics/summary` cuando aplique en widgets agregados
- `GET /api/metrics/alerts` cuando exista la tabla de anomalias activa

Tipos usados:

- Respuesta: `FacetsResponse`
- Params: `DateRangeFilter`

Parametros y restricciones:

- `start_date?: string` en formato `YYYY-MM-DD`.
- `end_date?: string` en formato `YYYY-MM-DD`.
- Ambos son inclusivos en backend.
- Ambos son opcionales.

Edge cases UI (minimo 2):

1. Solo `start_date` informado:
- UI envia solo `start_date`.
- Se muestran datos desde esa fecha hasta el maximo disponible.

2. Solo `end_date` informado:
- UI envia solo `end_date`.
- Se muestran datos desde el minimo disponible hasta esa fecha.

3. `start_date > end_date`:
- UI bloquea refresh de datos.
- Se muestra validacion inline y estado previo de datos.

## Funcionalidad 2 - Tabla de alertas de anomalias

Objetivo:

- Mostrar periodos donde `outcome` sube por encima de un umbral configurable.

Endpoint consumido:

- `GET /api/metrics/alerts`

Tipos usados:

- Respuesta: `AlertEntry`, `AlertsResponse`
- Params: `AlertsParams`

Parametros y restricciones:

- `threshold: number`
- Rango UI permitido: `0.01` a `1.0`.
- Valor por defecto UI: `0.3`.
- Backend acepta `threshold >= 0`.
- `start_date?: string` y `end_date?: string` en formato `YYYY-MM-DD`.
- `group_by?: 'day' | 'week' | 'month'` (default API: `month`).
- `business_type?: 'B2B' | 'B2C'` opcional.

Edge cases UI (minimo 2):

1. Respuesta vacia (`[]`):
- La tabla sigue renderizada.
- Se muestra mensaje explicito: `No se detectaron anomalias para el umbral actual`.

2. Umbral fuera de rango:
- Si es menor que `0.01`, UI corrige a `0.01`.
- Si es mayor que `1.0`, UI corrige a `1.0`.
- Mientras esta invalido, muestra error inline.

3. Rango de fechas activo sin datos:
- Request incluye `start_date`/`end_date`.
- Tabla muestra estado vacio explicito, no desaparece.

## Funcionalidad 3 - Vista comparativa B2B vs B2C

Objetivo:

- Comparar ingresos de B2B vs B2C usando top-5 categorias de ingreso y grafico consolidado.

Endpoints consumidos:

- `GET /api/metrics/facets`
- `GET /api/metrics/categories/top?operation_type=income&limit=5&business_type=B2B`
- `GET /api/metrics/categories/top?operation_type=income&limit=5&business_type=B2C`

Tipos usados:

- Respuesta: `FacetsResponse`, `CategoryEntry`, `TopCategoriesResponse`
- Params: `TopCategoriesParams`, `DateRangeFilter`

Parametros y restricciones:

- `operation_type: 'income' | 'outcome'` (en esta feature se fija a `income`).
- `limit: number` (backend permite `1..20`; en esta feature se fija a `5`).
- `business_type?: 'B2B' | 'B2C'` para separar paneles.
- `start_date?: string` y `end_date?: string` en formato `YYYY-MM-DD`.

Edge cases UI (minimo 2):

1. Top-5 vacio en un panel:
- Ese panel renderiza tabla vacia con mensaje propio.
- El otro panel conserva sus datos normales si tiene resultados.

2. Ambos paneles vacios:
- Se muestran dos estados vacios (uno por panel).
- Grafico comparativo se muestra con valores `0` y mensaje contextual.

3. Fechas fuera del dataset disponible:
- El filtro permite ingresar valores, pero las respuestas pueden quedar vacias.
- UI mantiene layout completo (dos paneles + grafico) con estados vacios claros.

## Matriz rapida de tipos

- F1 (Rango fechas): `DateRangeFilter` + `FacetsResponse`
- F2 (Alertas): `AlertsParams` + `AlertsResponse`
- F3 (B2B vs B2C): `TopCategoriesParams` + `TopCategoriesResponse` + `FacetsResponse`
