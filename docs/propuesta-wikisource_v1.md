# Propuesta de corrección para Wikisource (22/12/2026)

Al reutilizar textos de Wikisource en español para un lector de ebooks de
prueba (https://javacasm.github.io/lector-ebook-ia/lector.html) detectamos
dos cosas. La primera es un defecto real de la página principal de una obra;
la segunda es solo una observación para quien extraiga textos por subpáginas.

## 1. «Aventuras de Sherlock Holmes (Tomo I)» solo muestra dos páginas

La página https://es.wikisource.org/wiki/Aventuras_de_Sherlock_Holmes_(Tomo_I)
contiene únicamente:

```wikitext
<pages index="Aventuras de Sherlock Holmes - Tomo I (1909).pdf" current="'''Tomo I'''" include=3 header=1/>
{{página línea|label=}}
<pages index="Aventuras de Sherlock Holmes - Tomo I (1909).pdf" include=231/>
```

Es decir, transcluye la portada (página 3 del PDF) y la página 231, pero no
el cuerpo del libro, aunque las páginas corregidas existen en el espacio
«Página:» (comprobado: de la 5 a la 230 contienen los seis cuentos del tomo:
«Un escándalo en Bohemia», «Un caso de identidad», «El misterio del valle
Boscombe», «Las cinco pepitas de naranja», «El hombre del labio torcido» y
«El carbunclo azul»).

Propuesta, a elegir por la comunidad:

- Opción A (mínima): cambiar la segunda transclusión por el rango completo,
  p. ej. `<pages index="Aventuras de Sherlock Holmes - Tomo I (1909).pdf" from=5 to=230 />`,
  para que la página principal muestre el libro entero.
- Opción B (estructural, como otras obras): crear una subpágina por cuento
  —«Aventuras de Sherlock Holmes (Tomo I)/Un escándalo en Bohemia», etc.—
  transcluyendo en cada una su rango de páginas corregidas, y enlazarlas
  desde la página principal con un índice. Esto facilita además la
  reutilización por capítulos (lectores, audiolibros, EPUB).

Si la comunidad lo ve bien, nos ofrecemos a hacer la edición nosotros mismos
con una cuenta de Wikimedia, dejando constancia en la página de discusión.

## 2. Observación: redirección en «La isla del tesoro (Manuel Caballero)/1»

La subpágina «/1» es una redirección a «/I». Es correcta para navegar, pero
quien extraiga la obra enumerando subpáginas (como hicimos nosotros) obtiene
un «capítulo» fantasma con el texto «Redirige a:». No pedimos cambiarla; solo
lo dejamos anotado por si se valora borrar la redirección o documentarla.

---

Texto preparado por Jose Antonio Vacas (@javacasm) con ayuda de Muse, a
partir del trabajo en el lector de ebooks con IA
(https://github.com/javacasm/lector-ebook-ia). Gracias a la comunidad de
Wikisource por las transcripciones en dominio público que hacen posible el
proyecto.
