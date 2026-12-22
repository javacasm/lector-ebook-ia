# Checklist de pruebas pendientes — Lector de ebooks con IA

Actualizada el 22 de diciembre de 2026, con el lector en la **v0.3.23**
(https://javacasm.github.io/lector-ebook-ia/lector.html).
Marca cada casilla cuando la pruebes y anota lo que veas; con eso seguimos.

## En tu Android

- [ ] Recargar el lector en Chrome y ver la **v0.3.23** en la cabecera.
- [ ] Cabecera en una línea dentro de un libro: título, versión y «1 de 6» sin partirse.
- [ ] Controles de voz agrupados: Escuchar, 🐢, velocidad y 🐇 en una fila; al escuchar, el botón pasa a «⏹ Parar» sin descolocar nada.
- [ ] Escucha de un capítulo: ya no se corta a mitad de frase; cada trozo termina en punto (v0.3.19).
- [ ] Botón **«📲 Instalar el lector en este dispositivo»** en la biblioteca; instalar y abrir desde el icono «Lector», a pantalla completa.
- [ ] **Sin conexión**: con el lector ya visitado una vez, modo avión y abrir un libro de la biblioteca.
- [ ] Lectura rápida (RSVP) girando el móvil: la palabra sigue centrada.
- [ ] Cerrar y reabrir: vuelve al mismo libro, capítulo y punto de lectura, con tu tema, letra y velocidades.

## En iPad / iPhone (Safari)

- [ ] Abrir el lector en Safari y **Compartir → Añadir a pantalla de inicio**; icono «Lector» correcto.
- [ ] Abrir desde el icono: pantalla completa y biblioteca cargada.
- [ ] Sin conexión tras la primera visita.
- [ ] Escucha y lectura rápida en iOS (voces disponibles y velocidad).

## Con tus libros y tu Legion

- [ ] Subir un **EPUB tuyo sin DRM**: capítulos bien partidos, sin duplicados ni texto perdido.
- [ ] Leer de una **carpeta** con EPUB (en el Legion, Chrome/Edge o Firefox).
- [ ] Un EPUB **con DRM**: debe avisar, no mostrar texto ilegible.
- [ ] **Ollama en el Legion**: «Probar conexión» lista tus modelos (con `OLLAMA_ORIGINS=https://javacasm.github.io` si va como servicio, ver la ayuda en la tarjeta).
- [ ] **Generar resumen y personajes** de un libro importado con tu IA local: gancho y resúmenes sin desenlace, personajes razonables, tiempo que tarda.
- [ ] **Exportar ZIP** de tu biblioteca e **importarlo en otro dispositivo** (del Legion al móvil o al iPad).

## La validación que importa

- [ ] Enseñarle a tu hija las **5 fichas** de la fase 0 (https://javacasm.github.io/lector-ebook-ia/) y recoger sus respuestas: curiosidad 1–5, qué elige (película, resumen, leer 10 minutos) y qué le frena.
- [ ] Si alguna historia engancha, probar con ella el lector: resumen de 30 segundos, escucha y primeros minutos de lectura.

## Pendientes que no son pruebas

- [ ] Publicar la **propuesta de corrección a Wikisource** (Holmes tomo I) cuando tengas cuenta de Wikimedia; texto en `docs/propuesta-wikisource_v1.md`.
- [ ] Decidir si *El conde de Montecristo* entra con OCR del facsímil en el Legion o se queda como ficha.
- [ ] Google Sheets para las respuestas: aplazado por ti el 21/12/2026, solo si lo retomas.
