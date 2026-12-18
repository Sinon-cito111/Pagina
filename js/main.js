//Urbana
const URBANA_HORA = 10_000;
const URBANA_MEDIO_DIA = 30_000;
const URBANA_DIA_COMPLETO = 50_000;
//Montaña
const MONTANIA_HORA = 15_000;
const MONTANIA_MEDIO_DIA = 45_000;
const MONTANIA_DIA_COMPLETO = 70_000;
//Electrica
const ELECTRICA_HORA = 25_000;
const ELECTRICA_MEDIO_DIA = 70_000;
const ELECTRICA_DIA_COMPLETO = 110_000;

console.table({
    Urbana: {"1 hora": URBANA_HORA, "medio dia": URBANA_MEDIO_DIA, "dia completo": URBANA_DIA_COMPLETO},
    Montaña: {"1 hora": MONTANIA_HORA, "medio dia": MONTANIA_MEDIO_DIA, "dia completo": MONTANIA_DIA_COMPLETO},
    Electrica: {"1 hora": ELECTRICA_HORA, "medio dia": ELECTRICA_MEDIO_DIA, "dia completo": ELECTRICA_DIA_COMPLETO},
})

// ===== Reglas del cotizador (funciones puras: no imprimen ni usan variables externas) =====

// Minúsculas, sin tildes y sin espacios sobrantes: "Eléctrica " -> "electrica".
function normalizarTexto(texto) {
    return String(texto).trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

// Devuelve la tarifa por bicicleta, o null si el tipo o el plan no existen.
function obtenerTarifa(tipo, plan) {
    let tarifas; // [1 hora, medio dia, dia completo]
    switch (tipo) {
        case "urbana":
            tarifas = [URBANA_HORA, URBANA_MEDIO_DIA, URBANA_DIA_COMPLETO];
            break;
        case "montana":
            tarifas = [MONTANIA_HORA, MONTANIA_MEDIO_DIA, MONTANIA_DIA_COMPLETO];
            break;
        case "electrica":
            tarifas = [ELECTRICA_HORA, ELECTRICA_MEDIO_DIA, ELECTRICA_DIA_COMPLETO];
            break;
        default:
            return null;
    }
    switch (plan) {
        case "1 hora": return tarifas[0];
        case "medio dia": return tarifas[1];
        case "dia completo": return tarifas[2];
        default: return null;
    }
}

function esDiaValido(dia) {
    switch (dia) {
        case "lunes":
        case "martes":
        case "miercoles":
        case "jueves":
        case "viernes":
        case "sabado":
        case "domingo":
            return true;
        default:
            return false;
    }
}

// Devuelve el mensaje del primer problema encontrado, o null si todo está bien.
function validarEntradas(tipo, plan, cantidad, dia) {
    if (Number.isNaN(cantidad) || cantidad < 1 || !Number.isInteger(cantidad)) {
        return "Cantidad inválida: escribe un número entero de 1 o más.";
    }
    if (obtenerTarifa(tipo, plan) === null) {
        return "Tipo de bicicleta o plan inválido.";
    }
    if (!esDiaValido(dia)) {
        return "Día inválido: escribe un día de lunes a domingo.";
    }
    return null;
}

function calcularSubtotal(tipo, plan, cantidad) {
    return obtenerTarifa(tipo, plan) * cantidad;
}

// Urbanas: 2x1 los martes. Eléctricas: 20 % de lunes a jueves.
function aplicarPromocion(subtotal, tipo, dia, cantidad) {
    if (tipo === "urbana" && dia === "martes") {
        return (subtotal / cantidad) * Math.ceil(cantidad / 2);
    }
    if (tipo === "electrica" && ["lunes", "martes", "miercoles", "jueves"].includes(dia)) {
        return (subtotal * 80) / 100;
    }
    return subtotal;
}

// Total a pagar, o null si las entradas no son válidas.
function cotizar(tipo, plan, cantidad = 1, dia = "lunes") {
    const tipoLimpio = normalizarTexto(tipo);
    const planLimpio = normalizarTexto(plan);
    const diaLimpio = normalizarTexto(dia);
    if (validarEntradas(tipoLimpio, planLimpio, cantidad, diaLimpio) !== null) {
        return null;
    }
    const subtotal = calcularSubtotal(tipoLimpio, planLimpio, cantidad);
    return aplicarPromocion(subtotal, tipoLimpio, diaLimpio, cantidad);
}

// 12500 -> "$12.500" (en la semana 3 se cambiará por Intl).
function formatearPesos(valor) {
    const digitos = String(Math.abs(Math.round(valor)));
    let resultado = "";
    for (let i = 0; i < digitos.length; i++) {
        if (i > 0 && (digitos.length - i) % 3 === 0) {
            resultado += ".";
        }
        resultado += digitos[i];
    }
    return `${valor < 0 ? "-" : ""}$${resultado}`;
}

// ===== Pruebas (console.assert solo escribe en consola si algo falla) =====

function ejecutarPruebas() {
    console.assert(cotizar("urbana", "1 hora", 3, "martes") === 20_000, "martes + 3 urbanas x 1 hora");
    console.assert(cotizar("electrica", "dia completo", 1, "miercoles") === 88_000, "miércoles + 1 eléctrica día completo");
    console.assert(cotizar("montaña", "medio día", 3, "viernes") === 135_000, "3 de montaña medio día sin promoción");
    console.assert(cotizar("Eléctrica", "1 hora", 2, "viernes") === 50_000, "eléctrica fuera de promoción");
    console.assert(cotizar("urbana", "dia completo") === 50_000, "valores por defecto: 1 bicicleta, lunes");
    console.assert(cotizar("urbana", "1 hora", 2, "martes") === 10_000, "2x1 con cantidad par");
    console.assert(cotizar("moto", "1 hora") === null, "tipo inválido devuelve null");
    console.assert(cotizar("urbana", "1 hora", 0) === null, "cantidad inválida devuelve null");
    console.assert(formatearPesos(1_250_000) === "$1.250.000" && formatearPesos(900) === "$900", "formato de pesos");
}

ejecutarPruebas();

// ===== Menú interactivo (solo en Tarifas y rutas) =====

// Cancelar equivale a escribir "salir".
function pedirDato(pregunta) {
    const respuesta = prompt(`${pregunta}\n(escribe "salir" para terminar)`);
    return respuesta === null ? "salir" : normalizarTexto(respuesta);
}

function mostrarError(mensaje) {
    console.warn(mensaje);
    alert(mensaje);
}

function mostrarResumen(tipo, plan, cantidad, dia) {
    const subtotal = calcularSubtotal(tipo, plan, cantidad);
    const total = cotizar(tipo, plan, cantidad, dia);
    const descuento = subtotal - total;
    const textoDescuento = descuento > 0 ? `-${formatearPesos(descuento)}` : "sin promoción";
    const resumen = `Subtotal: ${formatearPesos(subtotal)}\nDescuento: ${textoDescuento}\nTotal: ${formatearPesos(total)}`;

    console.log(resumen);
    alert(resumen);
}

// Hace una cotización. Devuelve false cuando el usuario quiere salir.
function atenderCotizacion() {
    const preguntas = [
        "Tipo de bicicleta: urbana, montaña o eléctrica",
        "Plan: 1 hora, medio día o día completo",
        "Cantidad de bicicletas",
        "Día de la semana: lunes a domingo",
    ];
    const respuestas = [];
    for (const pregunta of preguntas) {
        const respuesta = pedirDato(pregunta);
        if (respuesta === "salir") {
            return false;
        }
        respuestas.push(respuesta);
    }

    const [tipo, plan, textoCantidad, dia] = respuestas;
    const cantidad = Number(textoCantidad);
    const error = validarEntradas(tipo, plan, cantidad, dia);

    if (error === null) {
        mostrarResumen(tipo, plan, cantidad, dia);
    } else {
        mostrarError(error);
    }
    return true;
}

function iniciarCotizador() {
    let seguir;
    do {
        seguir = atenderCotizacion();
    } while (seguir);
}

if (location.pathname.includes("tarifas")) {
    // La pausa deja que la página se dibuje antes del primer prompt.
    setTimeout(iniciarCotizador, 300);
}
