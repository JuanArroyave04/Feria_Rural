# Bitácora técnica - Semana 14

## 1. Datos generales

- **Estudiantes:** Juan Esteban Rendón Arroyave y Jerónimo Román
- **Grupo:** Mañana
- **Fecha:** 28/05/2026
- **Actividad:** QA, retroalimentación, JSON Server y plan de mejora
- **Proyecto:** Feria Rural Digital

## 2. Objetivo de la práctica

El objetivo de esta práctica fue revisar un proyecto web desde una mirada de aseguramiento de calidad. La actividad buscó comprobar que el sitio abriera correctamente, que el formulario validara datos, que JSON Server guardara información, que la tabla mostrara registros, que la interfaz fuera clara y que existiera documentación técnica suficiente para justificar las mejoras.

## 3. Archivos modificados

| Archivo | Bloque modificado | Propósito del cambio |
|---|---|---|
| `index.html` | Estructura del hero, formulario, tabla, botones, zona QA y footer | Mejorar estructura semántica, accesibilidad, diseño y funcionalidad visible |
| `src/css/styles.css` | Estilos globales, hero, tarjetas, formulario, tabla, foco, responsive | Crear una interfaz más profesional, legible y adaptable a celular |
| `src/js/app.js` | Flujo principal de eventos, creación, edición, eliminación, filtros y exportación | Corregir actualización de tabla y agregar funciones completas |
| `src/js/validation.js` | Reglas de validación y control de duplicados | Proteger integridad de datos antes de guardar |
| `src/js/ui.js` | Renderizado de tabla, mensajes, descarga y modo edición | Mejorar interacción, seguridad visual y experiencia de usuario |
| `src/js/api.js` | Funciones GET, POST, PUT y DELETE | Completar operaciones con JSON Server |
| `src/js/chart.js` | Configuración visual del gráfico | Mejorar lectura del análisis de intereses |
| `db.json` y `db.base.json` | Datos iniciales | Agregar campos coherentes y bugs de referencia corregidos |
| `docs/` | Plantillas y documentos | Completar actividades, bitácora, coevaluación, plan y mapa conceptual |

## 4. Qué esperaba que ocurriera

Esperábamos que el formulario rechazara datos vacíos, correos inválidos, celulares incompletos, registros duplicados y comentarios demasiado cortos. También esperábamos que, al guardar un registro válido, la tabla se actualizara de inmediato y el dato apareciera en JSON Server.

Además, esperábamos que el usuario pudiera editar, eliminar, buscar, filtrar y exportar registros sin errores críticos en consola.

## 5. Qué ocurrió realmente

Después de aplicar las correcciones, el proyecto quedó preparado para validar mejor la información y actualizar la tabla después de cada operación. Se agregaron funciones de edición, exportación JSON, exportación CSV y una interfaz visual más profesional. También se mejoró la accesibilidad con labels asociados, foco visible y mensajes más claros.

## 6. Comandos utilizados

```bash
npm install
npm run start
npm run check
npm run build
npm run reset-db
```

## 7. Errores o advertencias encontradas

Se identificaron validaciones débiles, documentación incompleta, falta de edición, ausencia de exportación y un problema importante: la tabla no se actualizaba inmediatamente después de guardar un visitante. También se encontró que el foco de teclado estaba eliminado en CSS, lo cual afecta accesibilidad.

## 8. Mejora realizada

La mejora principal fue convertir el proyecto en una versión más completa y profesional. Se reforzó la validación, se protegió la integridad de datos, se agregó edición de registros, exportación, mejor diseño responsive, documentación completa y plan de mejora.

## 9. Aprendizaje obtenido

Aprendimos que probar un proyecto no significa solamente abrirlo en el navegador. Es necesario revisar datos correctos e incorrectos, consola, accesibilidad, responsive, almacenamiento y claridad de los mensajes. También aprendimos que la documentación permite demostrar que una corrección fue pensada, aplicada y verificada.
