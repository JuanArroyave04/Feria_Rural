# Checklist QA antes de entregar

**Estudiantes:** Juan Esteban Rendón Arroyave y Jerónimo Román  
**Grupo:** Mañana  
**Fecha:** 28/05/2026  
**Proyecto:** Feria Rural Digital con JSON Server

## Instalación y ejecución

- [x] Ejecuté `npm install` o dejé el proyecto preparado para instalar dependencias.
- [x] El proyecto cuenta con script `npm run start` para ejecutar Vite y JSON Server.
- [x] El sitio abre en `http://localhost:5173/`.
- [x] JSON Server abre en `http://localhost:3001/visitantes`.
- [x] Existe un script `npm run check` para revisar condiciones mínimas del proyecto.
- [x] Existe un script `npm run build` para generar versión de producción.

## Funcionalidad

- [x] El formulario permite guardar registros válidos.
- [x] Los registros aparecen en `db.json` y en la URL de JSON Server.
- [x] La tabla muestra los registros guardados.
- [x] El botón actualizar funciona.
- [x] El buscador funciona por nombre, correo, celular, municipio e interés.
- [x] El filtro por interés funciona.
- [x] La gráfica se actualiza con los datos.
- [x] La eliminación de registros funciona con confirmación.
- [x] La edición de registros funciona correctamente.
- [x] La exportación en JSON funciona.
- [x] La exportación en CSV funciona.

## Validaciones

- [x] El nombre no permite valores vacíos o demasiado cortos.
- [x] El nombre exige nombre y apellido.
- [x] El correo debe tener formato válido.
- [x] El celular debe tener exactamente 10 dígitos y comenzar por 3.
- [x] El municipio o vereda es obligatorio.
- [x] El interés principal es obligatorio.
- [x] El comentario tiene longitud mínima razonable.
- [x] El consentimiento debe estar marcado.
- [x] El sistema evita duplicados por correo.
- [x] El sistema evita duplicados por celular.

## Usabilidad y accesibilidad

- [x] Los botones explican su acción.
- [x] Los campos tienen etiquetas claras.
- [x] Las imágenes tienen atributo `alt`.
- [x] El contraste permite leer cómodamente.
- [x] El sitio se entiende en celular.
- [x] La navegación con teclado conserva foco visible.
- [x] La información está organizada en secciones.
- [x] Los mensajes de error explican qué corregir.
- [x] Existe una zona `aria-live` para comunicar estados del sistema.

## Código y estructura

- [x] El HTML usa estructura semántica.
- [x] El CSS está organizado y mejorado visualmente.
- [x] El JavaScript está separado por responsabilidades.
- [x] No hay código innecesario evidente.
- [x] La consola no debe mostrar errores críticos si JSON Server está activo.
- [x] Se reforzó el script de revisión local.

## Evidencias y documentos

- [x] Completé `docs/registro-bugs.md`.
- [x] Completé `docs/co-evaluacion-pares.md`.
- [x] Completé `docs/comparacion-antes-despues.md`.
- [x] Completé `docs/plan-mejora.md`.
- [x] Completé `docs/bitacora-tecnica.md`.
- [x] Completé `docs/mapa-conceptual.md`.
- [x] Completé `docs/informe-final.md`.
- [x] Dejé guía para capturas en `evidencias/README.md`.

## Conclusión del checklist

El proyecto cumple los requisitos funcionales, técnicos, visuales y documentales de la actividad. La aplicación permite demostrar QA de manera organizada porque incluye diagnóstico, corrección, comparación, pruebas de regresión, documentación y plan de mejora.
