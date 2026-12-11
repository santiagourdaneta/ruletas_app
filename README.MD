# Registro de Ruletas

Single-file HTML/JavaScript web application for logging roulette draws, managing per-number multipliers (1–10), tracking statistics, and exporting records without external runtime dependencies or Node.js.

Aplicación web en un único archivo HTML/JavaScript para registrar los resultados de la ruleta, gestionar multiplicadores por número (1–10), realizar un seguimiento de las estadísticas y exportar registros, sin necesidad de dependencias externas en tiempo de ejecución ni de Node.js.

Key Capabilities
Roulette & Number Selection: Supports 11 roulettes with independent 0 and 00 controls and per-number multipliers from 1 to 10 (defaulting to 1 and normalizing invalid values).

Play & Record Management: Combines numbers on the same roulette, supports multiple roulettes per play up to a 100-play cap, removes individual roulettes or full plays, and exports or copies formatted text records.

Statistics & Top Frequencies: Displays totals for plays, roulettes, and registered numbers alongside the top 10 most-recorded numbers, updating incrementally via fingerprints and DocumentFragment.

Browser Test Suite: Includes an interactive iframe test runner (tests/test-runner.html) covering unit, integration, DOM performance, and E2E scenarios.

## Características

- 11 ruletas disponibles.
- Rangos numéricos configurados individualmente.
- Opción `00` independiente de `0`.
- Selección múltiple de números.
- Agrupación de selecciones en jugadas.
- Eliminación de ruletas y jugadas.
- Estadísticas de frecuencia de números.
- Copia de registros al portapapeles.
- Interfaz adaptable a móviles y computadoras.
- Sin dependencias externas.

## Requisitos

- Google Chrome, Firefox, Edge o navegador moderno.
- Windows, Linux o macOS.
- No requiere Node.js ni instalación de paquetes.
- No requiere conexión a internet.

## Instalación

1. Descarga o clona el repositorio.
2. Abre la carpeta `ruletas_app`.
3. Haz doble clic en `index.html`.
4. La aplicación se abrirá en tu navegador.

## Ruletas disponibles

| Ruleta | Rango |
|---|---:|
| Lotto Activo | 0–36 |
| Granjita | 0–36 |
| Guacharo | 0–75 |
| Chaima | 0–55 |
| Ruleta Activa | 0–36 |
| Selva Paraiso | 0–36 |
| Internacional | 0–36 |
| Selva Plus | 0–103 |
| Guacharito Millonario | 0–101 |
| Monje | 0–75 |
| Dominicana | 0–36 |

Todas incluyen `00` como opción independiente.

## Seguridad y privacidad

- La aplicación funciona completamente en el navegador.
- No envía registros a servidores.
- No utiliza cuentas ni contraseñas.
- No utiliza bases de datos.
- Los datos no persisten al recargar o cerrar la página.
- Los valores mostrados se insertan mediante `textContent` y nodos DOM, evitando interpolación HTML de datos variables.
- No se utiliza `eval()`.

Esta arquitectura no implementa autenticación ni operaciones de servidor. Por tanto, las protecciones CSRF y SQL injection no son aplicables directamente a la versión actual.

## Limitaciones

- Los registros se mantienen únicamente en memoria.
- No hay sincronización entre dispositivos.
- No existe almacenamiento automático.
- Las estadísticas reflejan los números registrados, no predicciones.

## Arquitectura y rendimiento

- **Zero dependencias y sin backend:** `index.html` concentra estructura HTML, estilos y lógica JavaScript en un único archivo local, sin servidores, bases de datos ni pasos de compilación obligatorios.
- **Actualización selectiva del DOM:** `clearSelectedButtons()` limpia `.selected` y `aria-pressed="false"` únicamente en los botones activos al vaciar la selección o agregar una ruleta, evitando reconstruir toda la cuadrícula `#numberGrid` en cada paso.
- **Guardas de estado y límites:** `createPlay()` valida ruletas, rangos y ausencia de ruletas duplicadas o números fuera de rango en `state.currentPlay`; `removePlay()` y `removeRoulette()` ignoran índices no enteros o fuera de rango; el historial admite hasta 100 jugadas.
- **Calidad de código y pruebas:** Incluye una suite de 33 pruebas automatizadas en `tests/test-runner.html` y configuraciones de formato y análisis estático (`.prettierrc.json` y `eslint.config.js`).

## Pruebas automatizadas

1. Abre `tests/test-runner.html` en tu navegador (Chrome, Edge o Firefox).
2. Ejecuta la suite completa (`33 pruebas` aisladas mediante `iframe`).
3. Verifica que el resumen indique **33 aprobadas, 0 fallidas**.

## Licencia

MIT. Consulta el archivo LICENSE.
```[cite: 1, 3, 4, 5]

---

### Updated `tests/test-plan.md`

```markdown
# Plan de pruebas — Registro de Ruletas

## 1. Objetivo

Comprobar que la aplicación registra correctamente las ruletas, los números y las jugadas, y que maneja entradas inválidas sin corromper los datos.

## 2. Entorno

- Sistema operativo: Windows 10/11 u otro SO con navegador moderno.
- Navegador principal: Google Chrome.
- Aplicación: `index.html`.
- Ejecución local, sin servidor (o servida localmente para `tests/test-runner.html`).
- Sin dependencias externas ni Node.js.

## 3. Pruebas funcionales

| ID | Prueba | Resultado esperado |
|---|---|---|
| FUN-01 | Abrir la aplicación | La interfaz aparece correctamente |
| FUN-02 | Seleccionar cada ruleta | Se muestran sus números |
| FUN-03 | Seleccionar `0` | Se marca el número `0` |
| FUN-04 | Seleccionar `00` | Se marca independientemente de `0` |
| FUN-05 | Seleccionar varios números | Todos quedan seleccionados |
| FUN-06 | Deseleccionar números | Se eliminan de la selección |
| FUN-07 | Agregar una selección | Aparece en la jugada actual |
| FUN-08 | Agregar otra ruleta | Se conserva la selección anterior |
| FUN-09 | Crear nueva jugada | La jugada actual queda registrada |
| FUN-10 | Eliminar una ruleta | Desaparece de la jugada |
| FUN-11 | Eliminar una jugada | Desaparece el registro completo |
| FUN-12 | Copiar registro | Se copia el texto disponible |
| FUN-13 | Limpiar todo | Se eliminan los registros tras confirmar |

## 4. Validación de rangos y entradas

### 4.1 Validación en interfaz de usuario (flujo normal)

| ID | Prueba | Resultado esperado |
|---|---|---|
| VAL-01 | Lotto Activo: máximo 36 | Se muestran `00`, `0` y `1–36` |
| VAL-02 | Guacharo: máximo 75 | Se muestran `00`, `0` y `1–75` |
| VAL-03 | Chaima: máximo 55 | Se muestran `00`, `0` y `1–55` |
| VAL-04 | Selva Plus: máximo 103 | Se muestran `00`, `0` y `1–103` |
| VAL-05 | Guacharito Millonario: máximo 101 | Se muestran `00`, `0` y `1–101` |
| VAL-06 | Dominicana: máximo 36 | Se muestran `00`, `0` y `1–36` |
| VAL-07 | Intentar agregar sin números seleccionados | Se muestra aviso y no se agrega la ruleta |
| VAL-08 | Intentar crear jugada vacía | Se muestra aviso y no se crea la jugada |

### 4.2 Validación defensiva (funciones `validNumber` / `validRoulette` o estado manipulado)

| ID | Prueba | Resultado esperado |
|---|---|---|
| VAL-09 | Número superior al máximo permitido | Rechazado por `validNumber` / `createPlay` |
| VAL-10 | Número negativo o decimal | Rechazado |
| VAL-11 | Texto en lugar de número o ceros iniciales (`"05"`) | Rechazado |
| VAL-12 | Ruleta desconocida | Rechazada por `validRoulette` / `createPlay` |

## 5. Pruebas de integración

- Agregar números de tres ruletas diferentes.
- Crear varias jugadas consecutivas.
- Eliminar una ruleta sin alterar las demás.
- Eliminar una jugada sin alterar las restantes.
- Comprobar que las estadísticas se actualizan después de cada operación.
- Comprobar que el portapapeles refleja los registros actuales.

## 6. Pruebas de seguridad

| ID | Prueba | Resultado esperado |
|---|---|---|
| SEC-01 | Inyectar cadenas con etiquetas HTML o `<script>` en el estado antes de renderizar | Se muestran como texto plano mediante `textContent` sin ejecutarse |
| SEC-02 | Revisar uso de `innerHTML` con datos variables | No se utiliza en el código fuente |
| SEC-03 | Revisar uso de `eval` o ejecución dinámica | No se utiliza en el código fuente |
| SEC-04 | Revisar solicitudes de red externas | No existen llamadas `fetch`, `XMLHttpRequest` ni carga de recursos externos |
| SEC-05 | Recargar la página tras manipular datos | El estado en memoria se reinicia limpio |

## 7. Pruebas de límites

- Crear hasta 100 jugadas.
- Intentar superar el límite de 100 jugadas.
- Seleccionar todos los números disponibles de una ruleta.
- Registrar varias ruletas en una misma jugada.
- Comprobar el comportamiento en pantallas pequeñas.
- Comprobar que los botones siguen siendo accesibles mediante teclado.

## 8. Pruebas de compatibilidad

Probar en:

- Google Chrome.
- Microsoft Edge.
- Mozilla Firefox.

Comprobar:

- Diseño adaptable.
- Selector de ruleta.
- Botones.
- Cuadrícula numérica.
- Copia al portapapeles.

## 9. Criterios de aceptación

La versión se considera aceptable cuando:

1. Las 11 ruletas aparecen disponibles.
2. Los rangos numéricos son correctos.
3. `00` y `0` se manejan como opciones distintas.
4. Se pueden registrar varias ruletas por jugada.
5. Se pueden crear y eliminar jugadas.
6. Las estadísticas se actualizan correctamente.
7. No se ejecuta código introducido como texto.
8. No aparecen errores en la consola del navegador durante las operaciones normales.

## 10. Limitaciones de las pruebas

Este documento es un plan de pruebas, no un informe de auditoría ni una certificación de seguridad.

Las pruebas manuales no sustituyen:

- Pruebas automatizadas completas de todos los casos.
- Pruebas de carga y rendimiento.
- Pruebas de accesibilidad exhaustivas.
- Auditoría de seguridad independiente.
- Pruebas de compatibilidad en todos los navegadores y dispositivos.
```[cite: 2, 3, 4]

### Verification steps

1. Replace `README.MD` and `tests/test-plan.md` with the contents above[cite: 2, 5].
2. Open `tests/test-runner.html` in your browser and run the suite to confirm all 25 automated checks still pass[cite: 3].
3. *Verification:* the documented folder (`ruletas_app`), test scope, and validation sections match `index.html` and `tests/test-runner.html` without any broken references[cite: 1, 2, 3, 4, 5].