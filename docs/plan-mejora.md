# Plan de mejora final

**Estudiantes:** Juan Esteban Rendón Arroyave y Jerónimo Román  
**Grupo:** Mañana  
**Fecha:** 28/05/2026

## Mejoras futuras propuestas

| ID | Mejora propuesta | Por qué es importante | Prioridad | Cómo se podría implementar | Tiempo estimado |
|---|---|---|---|---|---|
| MEJ-001 | Conectar el proyecto a un backend real | JSON Server es útil para práctica, pero una aplicación real necesita autenticación, seguridad y persistencia robusta | Alta | Crear una API con Node, Express o FastAPI y una base de datos real | 1 a 2 semanas |
| MEJ-002 | Agregar validación también en servidor | Las validaciones del navegador pueden ser manipuladas | Alta | Validar correo, celular, duplicados y campos obligatorios antes de guardar en backend | 1 semana |
| MEJ-003 | Incorporar autenticación básica | Permitiría diferenciar administradores y usuarios visitantes | Media | Agregar login y permisos para crear, editar y eliminar registros | 1 a 2 semanas |
| MEJ-004 | Mejorar evidencias visuales automáticas | Facilitaría demostrar pruebas antes/después | Media | Agregar carpeta con capturas organizadas y nombres estandarizados | 1 día |
| MEJ-005 | Crear pruebas automáticas | Ayudaría a detectar errores después de cada cambio | Media | Usar Vitest o pruebas unitarias para validaciones y utilidades | 1 semana |
| MEJ-006 | Exportar reporte en PDF | Sería útil para entregar informes de visitantes | Baja | Generar un reporte imprimible o usar una librería de PDF | 2 a 3 días |

## Reflexión individual o grupal

### 1. ¿Qué aprendimos al revisar bugs?

Aprendimos que un bug no siempre significa que la página deje de abrir. También puede ser una validación débil, un mensaje poco claro, una tabla que no se actualiza, un problema de accesibilidad o una función que falta para completar el flujo del usuario. Revisar bugs exige probar con datos correctos e incorrectos y documentar exactamente qué ocurrió.

### 2. ¿Qué aprendimos al recibir retroalimentación?

Aprendimos que una mirada externa ayuda a encontrar problemas que el equipo puede pasar por alto. La retroalimentación técnica permite mejorar sin atacar a la persona, porque se concentra en el proyecto, en la evidencia y en acciones concretas.

### 3. ¿Qué mejora fue más importante para el usuario?

La mejora más importante fue reforzar las validaciones y evitar duplicados, porque protege la calidad de los datos. También fue clave actualizar la tabla después de guardar, ya que el usuario necesita ver inmediatamente que su acción funcionó.

### 4. ¿Qué haríamos diferente si tuviéramos una semana más?

Implementaríamos una API real con validación del lado del servidor, autenticación básica y pruebas automáticas. También agregaríamos un reporte PDF para exportar los visitantes registrados.

### 5. ¿Cómo esta actividad ayuda a entregar proyectos más profesionales?

Ayuda porque enseña a revisar, corregir, comprobar y explicar el proyecto. Un trabajo profesional no solo incluye código, sino también pruebas, documentación, evidencias, accesibilidad, validación y plan de mejora.
