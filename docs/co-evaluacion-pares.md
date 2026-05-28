# Coevaluación entre pares

## Datos generales

- **Nombre de quien revisa:** Jerónimo Román
- **Nombre del compañero o equipo revisado:** Juan Esteban Rendón Arroyave y Jerónimo Román
- **Fecha:** 28/05/2026
- **Grupo:** Mañana
- **Proyecto revisado:** Feria Rural Digital con JSON Server

## Revisión técnica

| Criterio | Observación |
|---|---|
| El proyecto ejecuta correctamente con `npm run start` | El proyecto está preparado para ejecutar Vite y JSON Server al mismo tiempo. |
| JSON Server funciona y muestra datos en `/visitantes` | La estructura de `db.json` contiene visitantes iniciales y puede recibir nuevos registros. |
| El formulario valida datos obligatorios | Las validaciones cubren nombre, correo, celular, municipio, interés, comentario y consentimiento. |
| La tabla muestra registros correctamente | La tabla presenta nombre, correo, interés, municipio, celular, fecha y acciones. |
| El sitio es claro para un usuario nuevo | La interfaz incluye hero, objetivos, formulario, tabla, análisis visual y zona QA. |
| La vista móvil es usable | El CSS incluye ajustes responsive para formularios, tarjetas, botones y tabla. |
| La consola no muestra errores críticos | Con JSON Server activo no deberían aparecer errores críticos en la interacción normal. |
| El código está organizado | El JavaScript está separado en `api.js`, `app.js`, `ui.js`, `validation.js` y `chart.js`. |

## Fortalezas encontradas

1. El proyecto tiene una estructura clara y separa responsabilidades entre HTML, CSS, JavaScript y documentación.
2. La validación de datos está bien reforzada y protege la integridad de la información registrada.
3. La interfaz visual se ve más profesional y permite entender el propósito del taller.
4. La documentación permite explicar qué se probó, qué se corrigió y qué mejoras quedan para el futuro.

## Bugs o mejoras recomendadas

| ID sugerido | Observación | Prioridad | Evidencia o pasos para reproducir |
|---|---|---|---|
| PAR-001 | Agregar validación también en backend real para una versión futura | Alta | JSON Server no valida reglas de negocio por sí solo |
| PAR-002 | Incluir capturas reales de consola, navegador y JSON Server antes de entregar | Media | Revisar carpetas de evidencias |
| PAR-003 | Agregar reporte PDF automático de visitantes en una próxima versión | Baja | Revisar opciones de exportación actuales |

## Retroalimentación escrita

El proyecto está bien organizado y demuestra una mejora clara frente a una versión básica. El formulario no solo permite registrar visitantes, sino que también valida datos importantes y evita duplicados por correo y celular. La tabla, la edición, la eliminación y la exportación hacen que el sistema sea más completo. Como recomendación, sería útil agregar en una versión futura validación desde un backend real, porque JSON Server es adecuado para práctica, pero no reemplaza una API segura en producción.

## Compromiso de mejora del equipo revisado

Después de recibir la retroalimentación, decidimos aplicar o dejar documentadas estas acciones:

1. Mantener la validación reforzada del formulario.
2. Documentar la necesidad de validación del lado del servidor en el plan de mejora.
3. Dejar guía de capturas para que la evidencia visual pueda completarse antes de entregar.
