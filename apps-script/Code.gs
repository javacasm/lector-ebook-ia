/**
 * Recibe los resultados de la web «¿Te engancha esta historia?» (fase 0 del
 * lector de ebooks con IA) y añade una fila por respuesta a esta hoja.
 *
 * Instalación: ver README.md del repositorio.
 * Idea de Jose Antonio Vacas (@javacasm), 21/12/2026.
 */

var HOJA = "Respuestas";
var CABECERAS = [
  "fecha", "sesion", "alias", "tipo", "titulo", "curiosidad", "eleccion",
  "ya_conocia", "pidio_mas", "comentario", "sugerencia_tipo",
  "sugerencia_titulo", "sugerencia_motivo"
];

function doPost(e) {
  var datos = JSON.parse(e.postData.contents);
  var filas = datos.filas || [];
  var libro = SpreadsheetApp.getActiveSpreadsheet();
  var hoja = libro.getSheetByName(HOJA) || libro.insertSheet(HOJA);

  if (hoja.getLastRow() === 0) {
    hoja.appendRow(CABECERAS);
    hoja.setFrozenRows(1);
  }

  var valores = filas.map(function (f) {
    return [
      f.fecha || new Date().toISOString(),
      f.sesion || "",
      f.alias || "",
      f.tipo || "",
      f.titulo || "",
      f.curiosidad === "" || f.curiosidad == null ? "" : Number(f.curiosidad),
      f.eleccion || "",
      f.yaConocia || "",
      f.pidioMas || "",
      f.comentario || "",
      f.sugerenciaTipo || "",
      f.sugerenciaTitulo || "",
      f.sugerenciaMotivo || ""
    ];
  });

  if (valores.length) {
    hoja.getRange(hoja.getLastRow() + 1, 1, valores.length, CABECERAS.length)
        .setValues(valores);
  }

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, filas: valores.length }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return ContentService
    .createTextOutput("Receptor de resultados activo. Envía los datos con POST.")
    .setMimeType(ContentService.MimeType.TEXT);
}
