# Características del lector de ebooks con IA v1

Borrador de trabajo, 22 de diciembre de 2026. Idea de Jose Antonio Vacas
(@javacasm). Se irá puliendo característica a característica.

## Principios que mandan sobre todas

1. **Anti-spoiler por diseño.** Todo lo que genera la IA respeta un límite:
   «sin desenlace» para descubrir el libro, o «hasta aquí» según el progreso
   de lectura. Nunca se usa texto posterior a ese límite.
2. **IA local.** El procesamiento pesado se hace en casa (Legion con Ollama,
   qwen3:8b) una vez por libro; el móvil recibe el resultado ya hecho
   (ficha, resúmenes, audio, wiki) y responde al instante, sin conexión.
3. **Solo libros procesables.** EPUB sin DRM: dominio público, compra sin
   DRM o ficheros del usuario. Los EPUB con DRM de tienda o de eBiblio se
   leen en su aplicación oficial; el lector enlaza a ellos pero no los abre.
4. **Recompensa rápida.** Cada característica debe dar algo útil en menos de
   un minuto a alguien que hoy no lee.

## 1. Resumen con extensión elegible

- Niveles por tiempo, no por páginas: **30 segundos, 2, 10 y 30 minutos**
  (aprox. 75, 300, 1.500 y 4.500 palabras), más resumen por capítulo.
- Modos: *sin desenlace* (descubrir), *hasta aquí* (recapitular lo leído) y
  *completo* (solo tras terminar el libro o con aviso expreso).
- Cómo: el libro se trocea por capítulos; la IA resume trozos → capítulos →
  niveles. Cada afirmación guarda su capítulo de origen para poder
  comprobarla y para aplicar el límite anti-spoiler.
- Extra: «tengo 10 minutos» recomienda qué leer, escuchar o ver hoy.

## 2. Generación de audiolibros

- Narración del libro completo o de cualquier resumen, por capítulos, con
  pausa, velocidad y «seguir donde iba».
- Voces locales en español (Piper o Kokoro en el Legion); generar el audio
  en casa y sincronizar los MP3/M4B al móvil. Escuchar el resumen de
  10 minutos es la puerta de entrada; el libro entero, el paso siguiente.
- Respeto al texto: se narra lo que pone, sin resumir ni inventar. Los
  diálogos pueden llevar voz distinta (ver característica 4).
- Nota legal: audio para uso personal del dueño del ebook sin DRM; no se
  redistribuye.

## 3. Lectura rápida in-place (RSVP)

- Las palabras aparecen **sucesivamente en el centro de la pantalla**, una a
  una o en grupos de 2–3, a velocidad elegible (200–600 palabras/minuto).
  Es la técnica RSVP (*Rapid Serial Visual Presentation*).
- Sin IA: es solo presentación del texto, así que funciona en el móvil al
  instante y también sobre los resúmenes.
- Detalles que importan: pausa automática en puntos y comas, palabra larga
  más tiempo en pantalla, retroceder una frase, y salir a lectura normal en
  el mismo punto. Sirve para «probar» un capítulo en 3 minutos.

## 4. Conversión del libro en diálogos entre personajes

- La IA reescribe cada capítulo como **guion dialogado**: los personajes
  hablan entre sí y un narrador breve enlaza las escenas. Se puede leer como
  chat o escuchar con una voz por personaje (audiolibro dramatizado).
- Es una adaptación, no el texto original: debe decirlo claramente y
  permitir saltar al pasaje original en cualquier momento.
- Riesgos a controlar: que la IA invente frases que cambian la historia
  (anclar cada escena a su capítulo y marcar lo añadido), y el spoiler
  (mismo límite que los resúmenes).

## 5. Wiki del libro con listado de personajes

- Ficha viva del libro: **personajes** (quién es quién, relaciones, primera
  aparición), lugares, objetos clave, línea de tiempo y glosario del mundo
  de la historia.
- Anti-spoiler de verdad: la wiki crece con el progreso. Un personaje se
  describe solo con lo que se sabe hasta el capítulo leído; lo que se revela
  después no aparece hasta llegar ahí.
- Cómo: extracción de entidades por capítulo con la IA local, fusionando
  menciones (apodos, títulos) en una sola ficha por personaje, con enlaces
  a los pasajes donde aparece.
- Es la característica que más ayuda a no abandonar un libro largo: volver
  tras dos semanas y recordar quién era quién en 30 segundos.

## Orden de construcción propuesto

1. Importar EPUB sin DRM + lectura normal + progreso (base de todo).
2. Resumen por niveles sin desenlace (la promesa de la fase 0).
3. Escuchar resumen y capítulo (TTS del móvil primero; audiolibro generado
   en casa después).
4. Lectura rápida RSVP (barata de hacer, muy vistosa).
5. Wiki de personajes hasta aquí.
6. Diálogos entre personajes (la más experimental; al final).

## Preguntas abiertas

- ¿El primer libro de prueba es *Orgullo y prejuicio* (gratis y legal) u
  otro clásico de dominio público más corto?
- ¿Voces: una sola narradora o reparto por personaje desde el principio?
- ¿La wiki se genera entera en casa o capítulo a capítulo según se lee?
