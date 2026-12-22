# Versión de escritorio con IA local: EPUB propio y carpeta (22/12/2026)

Pregunta de Jose: en la versión de escritorio con acceso a IA local, ¿se
podría añadir una opción para que el usuario suba su propio EPUB o que se
lean de un directorio?

## Respuesta corta

Sí, y de hecho ya funciona una primera versión en la web del lector
(`lector.html`, tarjeta «Tu propio libro»): subir un EPUB sin DRM o elegir
una carpeta con EPUB, todo leído en el dispositivo sin subir nada a ningún
servidor. El libro importado se puede leer, escuchar y pasar por la lectura
rápida; el resumen y los personajes quedan marcados como pendientes de la
IA local.

## Cómo funciona en el navegador

- Un EPUB es un zip con XHTML dentro. Se descomprime en el propio navegador
  (sin librerías externas), se lee el `container.xml` y el OPF para sacar
  título, autor y el orden de capítulos (spine), y cada capítulo se convierte
  a párrafos, el mismo formato que usan los libros de Wikisource.
- Subir un fichero: selector de ficheros normal, funciona en escritorio y
  móvil.
- Leer de un directorio: en Chrome/Edge de escritorio, la File System Access
  API (`showDirectoryPicker`) permite elegir la carpeta y, si se guarda el
  permiso, reabrirla en visitas siguientes sin volver a preguntar. En
  Firefox y Safari se usa el selector de carpeta clásico
  (`webkitdirectory`), que no recuerda el permiso entre sesiones.
- Nada sale del dispositivo: el fichero no se sube a GitHub ni a ningún
  servidor. La biblioteca importada vive en memoria; guardarla entre sesiones
  sería con IndexedDB.

## En la versión de escritorio con IA local

La arquitectura prevista: el Legion (Ollama, qwen3:8b) procesa el EPUB una
vez y genera la ficha —resumen por niveles sin desenlace, wiki de personajes
«hasta aquí», diálogos por capítulo, audiolibro con voces locales— que el
lector (web o móvil) solo tiene que mostrar.

Dos vías para conectar el lector con la IA de casa:

1. **Procesador doméstico en Python**: un script vigila una carpeta
   («bandeja de entrada» de EPUB) o se lanza a mano; por cada libro nuevo
   genera un JSON con la ficha, en el mismo formato que `datos/catalogo.json`
   y `datos/<slug>.json`. El lector lo lee como un libro más.
2. **Servicio local**: el lector en el navegador llama a la API de Ollama en
   la red de casa (`http://localhost:11434` si es el mismo equipo). Requiere
   ajustar CORS en Ollama (`OLLAMA_ORIGINS`) y que la página se sirva en
   local o por HTTPS con certificado propio, porque una página HTTPS pública
   no puede llamar a un servicio HTTP local (contenido mixto).

La vía 1 es más simple y robusta para empezar: procesar una vez, leer en
cualquier dispositivo.

## Límites

- Solo EPUB **sin DRM**: los de Adobe, Kindle o Apple no se pueden abrir
  fuera de sus aplicaciones, ni procesar con la IA local.
- PDF y otros formatos quedan para después (el PDF necesita extracción de
  texto con orden de lectura, más delicada).
- Libros muy grandes: el procesado por capítulos con resumen jerárquico ya
  está planteado en `docs/caracteristicas-lector_v1.md`.

---

Idea de Jose Antonio Vacas (@javacasm); documento y prototipo preparados con
Muse. Referencias: File System Access API
(https://developer.mozilla.org/en-US/docs/Web/API/File_System_API),
especificación EPUB (https://www.w3.org/TR/epub-33/), Ollama
(https://ollama.com).
