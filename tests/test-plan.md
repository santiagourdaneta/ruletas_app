
# Plan de pruebas — Registro de Ruletas

## 1. Objetivo

Comprobar que la aplicación registra correctamente las ruletas, los números y las jugadas, y que maneja entradas inválidas sin corromper los datos.

## 2. Entorno

- Sistema operativo: Windows 10/11.
- Navegador principal: Google Chrome.
- Aplicación: index.html.
- Ejecución local, sin servidor.
- Sin dependencias externas.

# Plan de pruebas — `ruletas_app` (33 pruebas)

El ejecutor en `tests/test-runner.html` carga `index.html` en un `iframe` limpio por caso de prueba, simula interacciones de usuario y espía `navigator.clipboard` y `window.confirm`.

## Cobertura por bloque (Pruebas 1 a 33)

| Rango | Área cubierta | Comportamientos verificados |
|---|---|---|
| **1–6** | Arranque, catálogo y cuadrícula | Contenedores principales, 11 ruletas y sus límites máximos, separación de `0` y `00`, selección/deselección y `#clearSelection`. |
| **7–13** | Selección y armado de jugadas | Rechazo de selección vacía, selección múltiple, prevención de duplicados, fusión en una misma ruleta, jugadas multi-ruleta, creación y rechazo de jugada vacía. |
| **14–19, 28** | Eliminación y estadísticas | Actualización de `#numberCount` y `#rouletteCount`, borrado de una ruleta sin afectar otras, eliminación automática de jugadas vacías y recálculo del top 10 de `#frequencies` (con desempate numérico `localeCompare` en `"es"`). |
| **20–24, 32–33** | Exportación, portapapeles y reinicio | Formato de `exportText()`, bloqueo al copiar sin datos, anuncio de éxito y fallo cuando `clipboard.writeText` rechaza, cancelación/confirmación de `clearAll()`, vaciado de `currentPlay` y restauración de `"Sin datos todavía."`. |
| **25–27, 29–31** | Límites, robustez, accesibilidad y rendimiento | Tope de 100 jugadas, validación unitaria de `validRoulette()` y `validNumber()`, latencia al crear 100 jugadas, foco y `aria-pressed` en botones y controles, rechazo de `state.currentPlay` corrupto o duplicado, e ignorar índices inválidos en `removePlay()` y `removeRoulette()`. |

## Criterio de aceptación

- Todas las **33 pruebas** finalizan en estado `APROBADA` (`0 fallidas`) sin errores no controlados en consola.

## Limitaciones de las pruebas

Este documento es un plan de pruebas, no un informe de auditoría ni una certificación de seguridad.

Las pruebas manuales no sustituyen:

- Pruebas automatizadas.
- Pruebas de carga y rendimiento.
- Pruebas de accesibilidad exhaustivas.
- Auditoría de seguridad independiente.
- Pruebas de compatibilidad en todos los navegadores y dispositivos.
