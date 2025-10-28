window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script11 = function()
{
  // CÓDIGO DE CAPTURA - Sergio Sarmiento 3057778896

console.log(" Módulo de Integración (Método URL) ");
console.log("-------------------------------------------");
console.log("Iniciando captura de parámetros...");

var player = GetPlayer();

// Función para leer un parámetro específico de la URL (sin cambios)
function getUrlParameter(name) {
    name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
    var regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
    var results = regex.exec(window.location.search);
    return results === null ? "" : decodeURIComponent(results[1].replace(/\+/g, ' '));
}

// 1. Leer directamente los parámetros

var courseId = getUrlParameter('id_curso');
var userId = getUrlParameter('id_user');
var fullName = getUrlParameter('name');

// -----------------------------

console.log("Valores encontrados en la URL:");
console.log(" -> id_curso:", courseId || "No encontrado");
console.log(" -> id_user:", userId || "No encontrado");
console.log(" -> name:", fullName || "No encontrado");

alert(`Valores encontrados en la URL:
 -> id_curso: ${courseId || "No encontrado"}
 -> id_user: ${userId || "No encontrado"}
 -> name: ${fullName || "No encontrado"}`);
 
// 2. Guardar los valores en las variables
player.SetVar("id_curso_moodle", courseId);
player.SetVar("id_user_moodle", userId);
player.SetVar("nombre_usuario_moodle", fullName);

console.log("-------------------------------------------");
console.log(" Captura Finalizada. Valores guardados: ");
console.log(" -> id_curso_moodle:", player.GetVar("id_curso_moodle"));
console.log(" -> id_user_moodle:", player.GetVar("id_user_moodle"));
console.log(" -> nombre_usuario_moodle:", player.GetVar("nombre_usuario_moodle"));
console.log("-------------------------------------------");
}

window.Script12 = function()
{
  // CÓDIGO PARA ENVIAR PROGRAMA, FACULTAD Y FECHA

// --- Función de ayuda para validar el formato YYYY-MM-DD ---
// ¡Esta función es excelente y la conservamos!
function validarFormatoFecha(fecha) {
    var regex = /^\d{4}-\d{2}-\d{2}$/;
    if (!regex.test(fecha)) return false;
    
    var partes = fecha.split('-');
    var d = new Date(partes[0], partes[1] - 1, partes[2]);
    return d.getFullYear() == partes[0] && (d.getMonth() + 1) == partes[1] && d.getDate() == partes[2];
}
// ----------------------------------------------------------------

console.log("Preparando envío de datos (programa, facultad, fecha)...");
var player = GetPlayer();

// 1. LEER LOS DATOS DE MOODLE YA GUARDADOS EN LAS VARIABLES DE STORYLINE
var idCurso = player.GetVar("id_curso_moodle");
var idUser = player.GetVar("id_user_moodle");
var userName = player.GetVar("nombre_usuario_moodle");

// --- 2. VALIDACIÓN SILENCIOSA (¡AQUÍ ESTÁ EL CAMBIO!) ---
// Si no hay IDs, registra un aviso en la consola y detente.
if (idCurso === "" || idUser === "") {
    console.warn("Intento de envío sin IDs de Moodle. (Probable acceso fuera de la plataforma). Operación cancelada.");
    return; // Detiene la ejecución silenciosamente
}
// ----------------------------------------------------

// 3. Obtener las variables de los campos de texto de esta pantalla
var programaAcademico = player.GetVar("txt19");
var facultad = player.GetVar("txt20");
var fecha = player.GetVar("txt21");

// 4. VALIDACIÓN DE FECHA (Mantenemos esta alerta, es útil para el usuario)
if (!validarFormatoFecha(fecha)) {
    alert("ERROR DE FORMATO:\n\nLa fecha debe estar en formato AAAA-MM-DD.\n\nEjemplo: 2025-10-23.");
    return; // Detiene la ejecución si el formato es incorrecto
}

// 5. Construir el cuerpo de la solicitud POST
var apiUrl = "https://virtual.ucundinamarca.edu.co/apps/api-formulario-recursos/public/api/v1/formularios";
var datosFormulario = {
    "id_curso_moodle": idCurso,
    "id_user_moodle": idUser,
    "name_user_moodle": userName,
    "programa_academico": programaAcademico,
    "facultad": facultad,
    "fecha": fecha
};

console.log("Datos que se enviarán a la API:", datosFormulario);

// 6. Realizar la solicitud POST (fetch)
fetch(apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datosFormulario)
})
.then(response => {
    if (!response.ok) throw new Error('Error del servidor: ' + response.status);
    return response.json();
})
.then(data => {
    console.log("Datos actualizados con éxito. Respuesta:", data);
})
.catch(error => {
    console.error("Error al actualizar el formulario:", error);
    alert("Error al guardar: " + error.message);
});
}

window.Script13 = function()
{
  // CÓDIGO PARA DESCARGAR EL PDF FINAL

console.log("Preparando la descarga del PDF...");
var player = GetPlayer();

// 1. Leer los IDs de Moodle que fueron guardados en las variables de Storyline
var idCurso = player.GetVar("id_curso_moodle");
var idUser = player.GetVar("id_user_moodle");

// 2. Validación Estricta: Si los IDs están vacíos, no se puede continuar.
// Esto asegura que solo un usuario real que entró desde Moodle pueda descargar.
if (idCurso === "" || idUser === "") {
    var errorMsg = "ERROR CRÍTICO: No se encontraron los IDs de Moodle. No se puede generar el documento.";
    console.error(errorMsg);
    alert(errorMsg + " Por favor, reinicie el curso e inténtelo como estudiante.");
    return; // Detiene la ejecución del código si no hay IDs
}

// 3. Construir la URL de descarga usando los IDs recuperados
var baseUrl = "https://virtual.ucundinamarca.edu.co/apps/api-formulario-recursos/public/api/v1/formularios";
var urlDescarga = baseUrl + "/" + idCurso + "/" + idUser + "/pdf";

console.log("Abriendo URL de descarga:", urlDescarga);

// 4. Abrir la URL en una nueva pestaña para iniciar la descarga
window.open(urlDescarga, '_blank');
}

};
