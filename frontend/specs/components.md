# Especificacion de componentes

## Funcionalidad 1 - Filtro de rango de fechas en dashboard principal

### Componente: DateRangeFilterBar

Props:

- `value: DateRangeFilter`
- `availableRange: Pick<FacetsResponse, 'min_date' | 'max_date'>`
- `onChange: (next: DateRangeFilter) => void`
- `isLoading?: boolean`

Layout:

- Barra horizontal en la parte superior del dashboard principal.
- Input de inicio a la izquierda y input de fin a la derecha.
- Texto de ayuda debajo o a la derecha de los inputs con el rango disponible: `Disponible: {min_date} a {max_date}`.
- En mobile, inputs apilados verticalmente y texto de ayuda debajo.

Reglas de comportamiento:

- Ambos campos son opcionales.
- Si solo `start_date` tiene valor, la UI aplica filtro desde esa fecha hacia adelante (sin limite superior).
- Si solo `end_date` tiene valor, la UI aplica filtro desde el inicio del dataset hasta esa fecha (sin limite inferior).
- Si ambos estan vacios, la UI solicita y muestra datos sin filtro de fecha.
- Si el usuario define `start_date > end_date`, el componente no dispara refresco de datos y muestra error de validacion inline.

Representacion del rango disponible:

- El texto de referencia usa `FacetsResponse.min_date` y `FacetsResponse.max_date`.
- Si la carga de facetas falla, se muestra `Rango no disponible` y los inputs siguen visibles.

## Funcionalidad 2 - Tabla de alertas de anomalias

### Componente: AlertsThresholdControl

Props:

- `value: number`
- `min?: number` (default `0.01`)
- `max?: number` (default `1`)
- `step?: number` (default `0.01`)
- `onChange: (value: number) => void`

Reglas de validacion del umbral:

- Si el usuario ingresa valor menor a `0.01`, se corrige a `0.01` al confirmar blur/submit.
- Si el usuario ingresa valor mayor a `1`, se corrige a `1` al confirmar blur/submit.
- Mientras el valor temporal sea invalido, se muestra mensaje inline: `Ingresa un valor entre 0.01 y 1.0`.
- El valor por defecto inicial es `0.3`.

### Componente: AlertsTable

Props:

- `rows: AlertsResponse`
- `threshold: number`
- `isLoading?: boolean`
- `emptyMessage?: string` (default `No se detectaron anomalias para el umbral actual`)

Columnas y tipos:

- `Periodo` -> `AlertEntry.period` (`string`, normalmente `YYYY-MM`).
- `Outcome registrado` -> `AlertEntry.outcome_total` (`number`).
- `Media movil (3 periodos previos)` -> `AlertEntry.baseline_average` (`number`).
- `Incremento porcentual` -> `AlertEntry.increase_ratio` (`number`, ratio formateado como `%`).

Reglas de render:

- Si `rows.length === 0`, renderiza estado vacio explicito en la tabla (fila unica ocupando 4 columnas con el mensaje).
- La tabla no desaparece en estado vacio.
- La consulta de alertas usa `AlertsParams` y debe incluir el rango de fechas activo (`start_date` y/o `end_date`) cuando exista.

## Funcionalidad 3 - Vista comparativa B2B vs B2C

### Componente de pagina: BusinessComparisonView

Props:

- `dateRange: DateRangeFilter`
- `b2bTopCategories: TopCategoriesResponse`
- `b2cTopCategories: TopCategoriesResponse`
- `facets: FacetsResponse`
- `isLoading?: boolean`

Layout:

- Encabezado con filtro de fechas (mismo patron de `DateRangeFilterBar`).
- Dos paneles en paralelo: panel B2B y panel B2C.
- Debajo de ambos paneles, un grafico unico de comparacion de ingresos totales.

### Componente: BusinessTopCategoriesPanel

Props:

- `title: 'B2B' | 'B2C'`
- `rows: TopCategoriesResponse`
- `groupTotalIncome: number`
- `isLoading?: boolean`
- `emptyMessage?: string`

Tabla top-5 por panel:

- Columna `Categoria` -> `CategoryEntry.category`.
- Columna `Ingresos totales` -> `CategoryEntry.total_amount`.
- Columna `% del total del grupo` -> `(total_amount / groupTotalIncome) * 100`.

Estado vacio por panel:

- Si el top-5 de un panel esta vacio, ese panel renderiza una tabla vacia con mensaje propio: `Sin categorias de ingreso para el rango seleccionado`.
- El otro panel sigue mostrando datos si tiene resultados.

### Componente: B2BvsB2CIncomeComparisonChart

Props:

- `b2bTotalIncome: number`
- `b2cTotalIncome: number`
- `currency?: string`

Que muestra:

- Grafico comparativo con exactamente dos puntos de datos/barras: `B2B` y `B2C`.
- Cada punto representa el total de ingresos del grupo dentro del rango de fechas activo.
- Si ambos totales son `0`, renderiza el grafico con valores en cero y un texto contextual: `No hay ingresos en el rango seleccionado`.
