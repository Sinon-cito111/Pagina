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

const tipo = "montaña";
const plan = "medio dia";
const cantidad = 3;
const precioUnitario = MONTANIA_MEDIO_DIA;
const total = precioUnitario * cantidad; 

console.log(`cotizacion: ${cantidad} bicicletas de ${tipo} por ${plan} = total $${total}`);

console.table({
    Urbana: {"1 hora": URBANA_HORA, "medio dia": URBANA_MEDIO_DIA, "dia completo": URBANA_DIA_COMPLETO},
    Montaña: {"1 hora": MONTANIA_HORA, "medio dia": MONTANIA_MEDIO_DIA, "dia completo": MONTANIA_DIA_COMPLETO},
    Electrica: {"1 hora": ELECTRICA_HORA, "medio dia": ELECTRICA_MEDIO_DIA, "dia completo": ELECTRICA_DIA_COMPLETO},
})

// ===== Cotizador interactivo (solo en Tarifas y rutas) =====

// Devuelve el texto en minúsculas y sin tildes. Cancelar equivale a "salir".
function pedirDato(pregunta) {
    const respuesta = prompt(`${pregunta}\n(escribe "salir" para terminar)`);
    if (respuesta === null) {
        return "salir";
    }
    return respuesta.trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

function mostrarError(mensaje) {
    console.warn(mensaje);
    alert(mensaje);
}

// Devuelve null si el tipo o el plan no existen.
function obtenerTarifa(tipoBici, planElegido) {
    switch (tipoBici) {
        case "urbana":
            switch (planElegido) {
                case "1 hora": return URBANA_HORA;
                case "medio dia": return URBANA_MEDIO_DIA;
                case "dia completo": return URBANA_DIA_COMPLETO;
                default: return null;
            }
        case "montana":
            switch (planElegido) {
                case "1 hora": return MONTANIA_HORA;
                case "medio dia": return MONTANIA_MEDIO_DIA;
                case "dia completo": return MONTANIA_DIA_COMPLETO;
                default: return null;
            }
        case "electrica":
            switch (planElegido) {
                case "1 hora": return ELECTRICA_HORA;
                case "medio dia": return ELECTRICA_MEDIO_DIA;
                case "dia completo": return ELECTRICA_DIA_COMPLETO;
                default: return null;
            }
        default:
            return null;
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

function calcularTotal(tipoBici, tarifa, unidades, dia) {
    if (tipoBici === "urbana" && dia === "martes") {
        return tarifa * Math.ceil(unidades / 2); // 2x1
    }
    if (tipoBici === "electrica" && ["lunes", "martes", "miercoles", "jueves"].includes(dia)) {
        return tarifa * unidades * 0.8; // 20 % de descuento
    }
    return tarifa * unidades;
}

const enPesos = (valor) => `$${valor.toLocaleString("es-CO")}`;

// Hace una cotización. Devuelve false cuando el usuario quiere salir.
function cotizar() {
    const tipoBici = pedirDato("Tipo de bicicleta: urbana, montaña o eléctrica");
    if (tipoBici === "salir") return false;

    const planElegido = pedirDato("Plan: 1 hora, medio día o día completo");
    if (planElegido === "salir") return false;

    const textoCantidad = pedirDato("Cantidad de bicicletas");
    if (textoCantidad === "salir") return false;

    const dia = pedirDato("Día de la semana: lunes a domingo");
    if (dia === "salir") return false;

    const unidades = Number(textoCantidad);
    const tarifa = obtenerTarifa(tipoBici, planElegido);

    if (Number.isNaN(unidades) || unidades < 1 || !Number.isInteger(unidades)) {
        mostrarError("Cantidad inválida: escribe un número entero de 1 o más.");
    } else if (tarifa === null) {
        mostrarError("Tipo de bicicleta o plan inválido.");
    } else if (!esDiaValido(dia)) {
        mostrarError("Día inválido: escribe un día de lunes a domingo.");
    } else {
        const subtotal = tarifa * unidades;
        const totalConPromo = calcularTotal(tipoBici, tarifa, unidades, dia);
        const descuento = subtotal - totalConPromo;
        const textoDescuento = descuento > 0 ? `-${enPesos(descuento)}` : "sin promoción";
        const resumen = `Subtotal: ${enPesos(subtotal)}\nDescuento: ${textoDescuento}\nTotal: ${enPesos(totalConPromo)}`;

        console.log(resumen);
        alert(resumen);
    }
    return true;
}

function iniciarCotizador() {
    let seguir;
    do {
        seguir = cotizar();
    } while (seguir);
}

if (location.pathname.includes("tarifas")) {
    // La pausa deja que la página se dibuje antes del primer prompt.
    setTimeout(iniciarCotizador, 300);
}
