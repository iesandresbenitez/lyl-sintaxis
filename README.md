# Sintaxis en marcha

Aplicación educativa para aprender y practicar sintaxis de Lengua Castellana desde 1.º ESO hasta 2.º Bachillerato.

## Estado
Versión ampliada: navegación por seis niveles, cápsulas de aprendizaje, banco de 24 ejercicios autocorregibles (cuatro por nivel), constructor sintáctico interactivo con 12 tareas guiadas (dos por nivel), retos y progreso local.

## Ejecutar
Abre `index.html` en un navegador. No requiere instalación, servidor, dependencias ni claves externas.

## Publicar en GitHub Pages
En el repositorio, ve a **Settings → Pages**, selecciona **Deploy from a branch**, elige `main` y la carpeta `/ (root)`. Guarda los cambios.

## Estructura
- `index.html`: estructura de la aplicación.
- `styles.css`: identidad visual STEAM 4.0 y diseño responsive.
- `data.js`: niveles, contenidos y banco inicial de actividades.
- `app.js`: navegación, corrección, constructor de sintagmas y progreso.
- `tests/validate-data.js`: comprobaciones de integridad del banco de ejercicios y tareas.

## Criterios didácticos
La progresión se plantea como una secuencia orientativa. Los contenidos y la terminología deben revisarse y ajustarse a la programación didáctica del centro y al currículo autonómico. La aplicación no sustituye la explicación docente ni pretende imponer un único modelo de análisis en los casos donde existan convenciones distintas.

## Privacidad
El progreso se guarda únicamente en el almacenamiento local del navegador. No hay cuentas, envío de datos ni seguimiento remoto.
