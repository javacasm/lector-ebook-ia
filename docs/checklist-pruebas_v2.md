# Checklist de pruebas — Lector de ebooks con IA

Actualizada el 23 de diciembre de 2026, con el lector en la **v0.4.0**
(https://javacasm.github.io/lector-ebook-ia/lector.html).
Sustituye a `checklist-pruebas_v1.md` (v0.3.23).

## Ya confirmado

- [x] Biblioteca con 10 obras; 9 con texto completo (Holmes: los 12 cuentos,
      edición de Proyecto Fénix) y Montecristo como ficha sin texto.
- [x] Cabecera compacta: título y % de avance, versión, A−/A+, velocidad
      − ×N +, 🔊 Escuchar, ⚡ Lectura rápida y tema claro/oscuro.
- [x] Botones laterales rotados 90° desde 760 px (Resumen/Leer/Personajes a
      la izquierda, Biblioteca a la derecha); en móvil, pestañas arriba.
- [x] «1/12» entre el nombre del capítulo y →; anterior/siguiente también al
      final del capítulo, sin volver a subir.
- [x] Revisión visual en claro y oscuro de biblioteca, resumen, leer,
      personajes, diálogos y lectura rápida.

## Pendiente en tus dispositivos

- [ ] iPad: escucha 🔊 con la voz frase a frase (v0.3.34); si sigue mudo,
      decir si es desde el icono o Safari y si el modo silencio está activo.
- [ ] Android: instalar la PWA desde el botón, abrir desde el icono y
      modo avión sin conexión tras la primera visita.
- [ ] iPad/iPhone: añadir a pantalla de inicio y sin conexión.
- [ ] Cerrar y reabrir: mismo libro, capítulo, punto, tema, letra y
      velocidades.

## Con tus libros y tu Legion

- [ ] Subir un EPUB tuyo sin DRM; leer de una carpeta; aviso ante DRM.
- [ ] Ollama en el Legion: probar conexión y generar resumen/personajes.
- [ ] Exportar ZIP e importarlo en otro dispositivo.

## La validación que importa

- [ ] Las 5 fichas de la fase 0 con Rosa y recoger sus respuestas.
- [ ] Si alguna historia engancha, probar el lector con ella.

## Pendientes que no son pruebas

- [ ] Propuesta de corrección a Wikisource (texto en
      `docs/propuesta-wikisource_v1.md`), cuando haya cuenta de Wikimedia.
- [ ] Montecristo: OCR del facsímil en el Legion o quedarse como ficha.
- [ ] Google Sheets para las respuestas: aplazado el 21/12/2026.
