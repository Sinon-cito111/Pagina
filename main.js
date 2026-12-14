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