# Registro de bugs priorizado

**Estudiantes:** Juan Esteban Rendón Arroyave y Jerónimo Román  
**Grupo:** Mañana  
**Fecha:** 28/05/2026  
**Proyecto revisado:** Feria Rural Digital con JSON Server

## Escala de prioridad

| Prioridad | Significado |
|---|---|
| Alta | Impide una función importante o afecta la integridad de datos. |
| Media | Afecta usabilidad, accesibilidad, claridad o experiencia de usuario. |
| Baja | Es una mejora visual, organizativa o de detalle. |

## Tabla de bugs y hallazgos

| ID | Título del bug | Área | Prioridad | Pasos para reproducir | Resultado esperado | Resultado obtenido antes | Evidencia | Corrección aplicada | Estado |
|---|---|---|---|---|---|---|---|---|---|
| BUG-001 | La tabla no se actualizaba después de guardar | JavaScript / Datos | Alta | Completar el formulario con datos válidos y presionar Guardar visitante | El nuevo visitante debe aparecer inmediatamente en la tabla | El registro se guardaba en JSON Server, pero la tabla no cambiaba hasta actualizar manualmente | evidencias/antes/tabla-no-actualiza.png | Se agregó recarga de visitantes después de crear o actualizar registros | Corregido |
| BUG-002 | Teléfono permitía datos incompletos | Validación | Alta | Escribir un teléfono como `1234567` y enviar el formulario | El sistema debe rechazar el dato | El sistema aceptaba teléfonos con longitud insuficiente | evidencias/antes/telefono-invalido.png | Se agregó validación de celular colombiano de exactamente 10 dígitos y que comience por 3 | Corregido |
| BUG-003 | Correo con formato débil | Validación | Alta | Escribir `correo@` o `correo.com` | El sistema debe pedir un correo real | La validación anterior solo revisaba si existía `@` | evidencias/antes/correo-invalido.png | Se agregó expresión regular para validar estructura de correo | Corregido |
| BUG-004 | No existía control de duplicados | Integridad de datos | Alta | Registrar dos visitantes con el mismo correo o celular | El sistema debe impedir duplicados | El sistema podía guardar información repetida | evidencias/antes/duplicados.png | Se validan duplicados por correo y celular antes de crear o editar | Corregido |
| BUG-005 | El campo teléfono no tenía label asociado correctamente | Accesibilidad | Media | Revisar formulario con lector o inspeccionar HTML | Cada campo debe tener `label for` asociado al `id` | El campo usaba `span`, lo cual reduce accesibilidad | evidencias/antes/label-telefono.png | Se cambió a `<label for="telefono">Celular</label>` | Corregido |
| BUG-006 | Foco de teclado eliminado | Accesibilidad | Media | Navegar con tecla Tab | Debe verse claramente dónde está el foco | El CSS eliminaba `outline` sin reemplazo visible | evidencias/antes/foco-invisible.png | Se reemplazó por `focus-visible` con contorno visible | Corregido |
| BUG-007 | No existía edición de registros | Funcionalidad | Media | Intentar corregir un dato guardado | El usuario debería poder editar sin borrar y crear de nuevo | Solo existía botón de eliminar | evidencias/antes/sin-edicion.png | Se agregó flujo de edición, botón editar y actualización por `PUT` | Corregido |
| BUG-008 | No existía exportación de datos | Utilidad | Media | Intentar descargar registros | El usuario debería exportar información para evidencias | No había opción de exportación | evidencias/antes/sin-exportacion.png | Se agregaron botones de exportación JSON y CSV | Corregido |
| BUG-009 | Diseño visual básico y poco diferenciado | UX / Visual | Baja | Revisar la página en computador y celular | La interfaz debe verse clara, moderna y consistente | Algunas secciones se veían planas y poco profesionales | evidencias/antes/interfaz-basica.png | Se rediseñó hero, tarjetas, tabla, botones, fondo, estados y responsive | Corregido |
| BUG-010 | Documentación incompleta | Documentación | Media | Revisar archivos de `docs/` | La entrega debe explicar bugs, comparación, coevaluación y plan | Varias plantillas estaban vacías | evidencias/antes/documentos-vacios.png | Se completaron todos los documentos del estudiante | Corregido |

## Conclusión del diagnóstico

Los errores más importantes estaban relacionados con integridad de datos, actualización de la interfaz y accesibilidad. Las correcciones aplicadas fortalecen la calidad del proyecto porque evitan datos inválidos, mejoran la experiencia del usuario y permiten justificar técnicamente el proceso de mejora.
