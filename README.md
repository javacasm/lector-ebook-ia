# ¿Te engancha esta historia? — Fase 0 del lector de ebooks con IA

Web sencilla para validar el gancho del proyecto **lector de ebooks con IA**:
cinco historias en tarjetas móviles (gancho de 30 segundos, sin desenlace,
botón para escucharlo, curiosidad del 1 al 5 y elección de cómo seguir),
más una tarjeta final para que la persona añada un libro, película o serie
que le interese. Funciona igual en iOS y Android, sin instalar nada.

Idea de Jose Antonio Vacas (@javacasm), 21 de diciembre de 2026.
Las portadas se enlazan desde su fuente y pertenecen a sus editoriales.

## Publicar en GitHub Pages

1. Crear un repositorio público en GitHub (por ejemplo `lector-ebook-ia`).
2. Subir `index.html` y `.nojekyll` a la raíz del repositorio.
3. En el repositorio: **Settings → Pages → Build and deployment**:
   Source «Deploy from a branch», rama `main`, carpeta `/ (root)`.
4. La web quedará en `https://javacasm.github.io/lector-ebook-ia/`.

## Guardar los resultados: modo simple (actual)

Sin servidor ni cuentas: al terminar, el botón «Enviar mis respuestas»
abre el menú de compartir del móvil (WhatsApp, correo…) con el resumen ya
escrito, incluida la sugerencia final. También se puede copiar el resumen
o descargar un CSV. Las respuestas quedan además guardadas en el propio
dispositivo.

## Guardar los resultados en un Excel de Google (Google Sheets, aplazado)

Una web estática no puede escribir directamente en Sheets: hace falta un
pequeño receptor en Google Apps Script, que vive dentro de la propia hoja.

1. Crear una hoja de cálculo nueva en Google Sheets, por ejemplo
   «Lector ebooks IA — resultados fase 0».
2. En la hoja: **Extensiones → Apps Script**. Borrar el contenido y pegar
   el de [`apps-script/Code.gs`](apps-script/Code.gs). Guardar.
3. **Implementar → Nueva implementación → Aplicación web**:
   - Ejecutar como: **Yo**.
   - Quién tiene acceso: **Cualquier persona**.
   - Implementar y autorizar cuando lo pida.
4. Copiar la URL de la aplicación web (termina en `/exec`).
5. Pegarla en `index.html`, en la constante `ENDPOINT_RESULTADOS`, y volver
   a subir el fichero.

A partir de ahí, cada vez que alguien termina las tarjetas se añade una
fila por respuesta a la pestaña «Respuestas» de la hoja: fecha, sesión,
alias opcional, libro, curiosidad, elección, si ya conocía la historia,
qué le frena y su sugerencia final.

Sin esa URL, la web sigue funcionando: los resultados quedan en el
dispositivo y se pueden descargar en CSV o copiar como resumen.

> Nota de privacidad: la URL de Apps Script es pública por necesidad (la
> web no tiene servidor ni cuentas). Cualquiera que la conozca podría
> enviar filas falsas. Para una validación familiar es un riesgo aceptable;
> si algún día se abre al público, habrá que añadir una clave compartida
> o pasar a un backend propio.

## Probar en local

Abrir `index.html` en el navegador, o servir la carpeta:

```sh
python3 -m http.server 8000
```

y entrar en `http://localhost:8000`.
