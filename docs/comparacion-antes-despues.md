# Comparación antes y después

**Estudiantes:** Juan Esteban Rendón Arroyave y Jerónimo Román  
**Grupo:** Mañana  
**Fecha:** 28/05/2026

| Mejora aplicada | Problema inicial | Evidencia antes | Corrección realizada | Evidencia después | Cómo se comprobó que funcionó |
|---|---|---|---|---|---|
| Actualización de tabla | Después de guardar, la tabla no mostraba el nuevo registro inmediatamente | evidencias/antes/tabla-no-actualiza.png | Se llamó `loadVisitors()` después de crear o actualizar registros | evidencias/despues/tabla-actualizada.png | Se registró un visitante válido y apareció en la tabla sin recargar manualmente |
| Validación de celular | El formulario aceptaba teléfonos incompletos o con formato débil | evidencias/antes/telefono-invalido.png | Se agregó patrón para exigir 10 dígitos y comienzo por 3 | evidencias/despues/telefono-validado.png | Se probó con `12345`, `300abc` y `3001234567`; solo se aceptó el válido |
| Control de duplicados | Se podía guardar el mismo correo o celular más de una vez | evidencias/antes/duplicados.png | Se comparan correo y celular contra registros existentes antes de guardar | evidencias/despues/duplicados-bloqueados.png | Se intentó registrar un correo repetido y el sistema mostró error |
| Accesibilidad de formulario | El campo teléfono no tenía label asociado correctamente | evidencias/antes/label-telefono.png | Se agregó `label for="telefono"` y descripciones accesibles | evidencias/despues/label-telefono-corregido.png | Se inspeccionó el HTML y se probó navegación por teclado |
| Foco visible | El CSS eliminaba el foco de teclado | evidencias/antes/foco-invisible.png | Se agregó estilo `focus-visible` con contorno claro | evidencias/despues/foco-visible.png | Se navegó con Tab y se observó el foco visible en campos y botones |
| Edición de registros | No era posible corregir un visitante sin eliminarlo | evidencias/antes/sin-edicion.png | Se agregó botón Editar y actualización por `PUT` | evidencias/despues/edicion-funcional.png | Se editó un registro y se verificó el cambio en tabla y JSON Server |
| Exportación de datos | No existía forma de descargar registros | evidencias/antes/sin-exportacion.png | Se agregaron botones para exportar JSON y CSV | evidencias/despues/exportacion-json-csv.png | Se generaron archivos descargables con los registros filtrados |
| Diseño profesional | La interfaz se veía básica para una entrega avanzada | evidencias/antes/interfaz-basica.png | Se mejoró hero, tarjetas, botones, tabla, fondo y responsive | evidencias/despues/interfaz-profesional.png | Se revisó en computador y en vista móvil |

## Evidencia de consola

Ruta sugerida para captura:

```text
evidencias/consola/consola-sin-errores.png
```

**Antes de corregir:** podían aparecer advertencias relacionadas con validaciones débiles, actualización incompleta o interacción insuficiente.  
**Después de corregir:** con JSON Server activo, la consola no debe mostrar errores críticos al cargar, registrar, editar, eliminar, buscar, filtrar o exportar.

## Evidencia de JSON Server

Ruta sugerida para captura:

```text
evidencias/json-server/visitantes-json-server.png
```

**Registro de prueba usado:**  
Nombre: Carlos Restrepo  
Correo: carlos.restrepo@example.com  
Celular: 3004567890  
Municipio: Medellín  
Interés: Talleres  
Comentario: Deseo participar en los talleres comunitarios.

**URL revisada:**

```text
http://localhost:3001/visitantes
```

**Resultado observado:** el registro aparece en JSON Server y en la tabla del sitio después de guardar.
