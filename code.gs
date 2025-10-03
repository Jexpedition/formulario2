function doPost(e) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("Respuestas");

  sheet.appendRow([
    new Date(),
    e.parameter.ciudad || "",
    e.parameter.tipo || "",
    e.parameter.otroTipo || "",
    e.parameter.nombreAventura || "",
    e.parameter.nombreAventuraIngles || "",
    e.parameter.precio || "",
    e.parameter.porcentaje || "",
    e.parameter.precioVenta || "",
    e.parameter.gananciaJexpedition || "",
    e.parameter.descripcion || "",
    e.parameter.incluye || "",
    e.parameter.destacados || "",
    e.parameter.restringidos || "",
    e.parameter.agencia || "",
    e.parameter.tipoIdentificacion || "",
    e.parameter.numeroIdentificacion || "",
    e.parameter.telefonoCompleto || ""
  ]);

  return ContentService.createTextOutput("✅ Datos guardados correctamente");
}
