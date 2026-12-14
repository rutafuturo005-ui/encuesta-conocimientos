/**
 * Limita el permiso a esta Sheet; el script no puede abrir otras.
 * @OnlyCurrentDoc
 */

// Recibe las respuestas de la encuesta y agrega una fila por envío.
// Este script debe crearse desde la Google Sheet: Extensiones > Apps Script.

const COLUMNAS = ["timestamp", "nombre", "objetivo", "horas", "quiere_hacer", "cantidad", "codigos", "nombres"];
const LARGO_MAXIMO = 10000;

function doPost(e) {
  const candado = LockService.getScriptLock();
  try {
    const datos = JSON.parse(e.postData.contents);
    if (!datos.nombre || !datos.codigos) throw new Error("Faltan datos");

    candado.waitLock(20000); // evita que dos envíos simultáneos se pisen
    const hoja = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    if (hoja.getLastRow() === 0) hoja.appendRow(COLUMNAS);
    hoja.appendRow(COLUMNAS.map(function (columna) { return celda(datos[columna]); }));
    SpreadsheetApp.flush();
    return json({ ok: true });
  } catch (error) {
    console.error(error);
    return json({ ok: false, error: String(error) });
  } finally {
    candado.releaseLock();
  }
}

// Abrir la URL /exec en el navegador sirve para comprobar que está publicada.
function doGet() {
  return json({ ok: true, mensaje: "La encuesta está lista para recibir respuestas" });
}

// El apóstrofo inicial no se ve en la celda: obliga a guardar texto. Sin él,
// Sheets convierte "1-3" en una fecha y ejecuta como fórmula lo que empiece con "=".
function celda(valor) {
  if (typeof valor === "number") return valor;
  if (valor === undefined || valor === null) return "";
  const texto = Array.isArray(valor) ? valor.join(" | ") : String(valor);
  return "'" + texto.slice(0, LARGO_MAXIMO);
}

function json(objeto) {
  return ContentService.createTextOutput(JSON.stringify(objeto)).setMimeType(ContentService.MimeType.JSON);
}
