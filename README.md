# Semana 14 - QA, retroalimentación y JSON Server

## Proyecto: Feria Rural Digital

**Estudiantes:** Juan Esteban Rendón Arroyave y Jerónimo Román  
**Grupo:** Mañana  
**Fecha:** 28/05/2026  
**Asignatura:** Ejecutar el código de programación del software

Este proyecto corresponde a una entrega completa de Semana 14 enfocada en aseguramiento de calidad, retroalimentación entre pares, validación de formularios, JSON Server, experiencia de usuario, accesibilidad, estructura y mejora continua.

La aplicación permite registrar visitantes de una feria rural digital, guardar información en JSON Server, visualizar registros en una tabla, editar, eliminar, buscar, filtrar, exportar datos y analizar intereses mediante una gráfica.

---

## 1. Objetivo del proyecto

El objetivo es demostrar que una página web no solo debe abrir en el navegador, sino también funcionar de forma confiable, validar datos, proteger la integridad de la información, ser comprensible para el usuario y contar con documentación técnica clara.

---

## 2. Funcionalidades implementadas

- Registro de visitantes.
- Validación de nombre completo.
- Validación de correo electrónico.
- Validación de celular colombiano de exactamente 10 dígitos.
- Validación de municipio o vereda.
- Validación de interés principal.
- Validación de comentario mínimo.
- Confirmación obligatoria antes de guardar.
- Control de duplicados por correo y celular.
- Listado de visitantes desde JSON Server.
- Edición de registros.
- Eliminación con confirmación.
- Búsqueda por nombre, correo, celular, municipio o interés.
- Filtro por interés.
- Gráfica de distribución de intereses.
- Exportación en JSON.
- Exportación en CSV.
- Mensajes claros con SweetAlert2.
- Diseño responsive.
- Mejoras de accesibilidad básica.
- Documentación completa de QA.

---

## 3. Estructura del proyecto

```text
Semana14_QA_Retroalimentacion_JSON_Server/
├── index.html
├── package.json
├── db.json
├── db.base.json
├── README.md
├── src/
│   ├── assets-feria.svg
│   ├── css/styles.css
│   └── js/
│       ├── api.js
│       ├── app.js
│       ├── chart.js
│       ├── ui.js
│       └── validation.js
├── docs/
│   ├── bitacora-tecnica.md
│   ├── checklist-qa.md
│   ├── co-evaluacion-pares.md
│   ├── comparacion-antes-despues.md
│   ├── informe-final.md
│   ├── mapa-conceptual.md
│   ├── plan-mejora.md
│   ├── registro-bugs.md
│   └── rubrica.md
├── evidencias/
└── scripts/
    ├── qa-check.mjs
    └── reset-db.mjs
```

---

## 4. Instalación y ejecución

Abre la carpeta completa del proyecto en Visual Studio Code. Luego ejecuta:

```bash
npm install
npm run start
```

El comando `npm run start` inicia dos servicios al mismo tiempo:

- Sitio web con Vite: `http://localhost:5173/`
- API simulada con JSON Server: `http://localhost:3001/visitantes`

Para restaurar la base de datos inicial:

```bash
npm run reset-db
```

Para ejecutar la revisión automática básica:

```bash
npm run check
```

Para generar una versión de producción:

```bash
npm run build
```

---

## 5. Mejoras aplicadas

Se corrigieron problemas de validación, accesibilidad, actualización de tabla, duplicados, edición de registros, exportación de datos y diseño responsive. También se completó la documentación académica con registro de bugs, coevaluación, comparación antes/después, plan de mejora, bitácora técnica, mapa conceptual, informe final y evidencias sugeridas.

---

## 6. Entrega

El proyecto está preparado para entregarse como carpeta comprimida. No se debe incluir `node_modules`, porque esa carpeta se reconstruye con `npm install`.
