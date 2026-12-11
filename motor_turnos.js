
// PROYECTO INTEGRADOR - MÓDULO 2
// Emprendimiento: VitroPunto - Gestión de Turnos para Vidriería y Cerramientos

const NOMBRE_NEGOCIO = "VitroPunto";
const IVA_PORCENTAJE = 0.21;

let nombreCliente = "";
let servicioSeleccionado = "";
let precioBaseServicio = 0;
let cuposDisponiblesDia = 0;
let esClienteVIP = false;
let codigoCuponIngresado = "";
let agendaAbierta = true;



nombreCliente = "Lucía Fernández";
servicioSeleccionado = "Visita técnica y medición";
cuposDisponiblesDia = 2;
esClienteVIP = false;
codigoCuponIngresado = "";
agendaAbierta = true;

console.log(`ESCENARIO A - ${NOMBRE_NEGOCIO.toUpperCase()} (Cliente Comun sin vip, sin descuento, con cupo)`);
console.log(`Solicitud de turno para: ${nombreCliente}`);

let reservaAutorizada = false;

if (cuposDisponiblesDia > 0 && agendaAbierta === true) {
    reservaAutorizada = true;
    cuposDisponiblesDia--;
    console.log(`[ÉXITO] Turno pre-autorizado. Cupos restantes: ${cuposDisponiblesDia}`);
} else {
    console.log(`[RECHAZADO] No es posible agendar el turno.`);
}

if (reservaAutorizada === true) {
    precioBaseServicio = servicioSeleccionado === "Visita técnica y medición" ? 15000 : 28000;
    let porcentajeDescuento = (esClienteVIP === true || codigoCuponIngresado.trim().toUpperCase() === "PROMO20") ? 0.20 : 0;

    const montoDescuento = precioBaseServicio * porcentajeDescuento;
    const precioConDescuento = precioBaseServicio - montoDescuento;
    const montoIVA = precioConDescuento * IVA_PORCENTAJE;
    const precioFinalTotal = precioConDescuento + montoIVA;

    console.log(`RESUMEN DE FACTURACIÓN:`);
    console.log(`- Servicio: ${servicioSeleccionado} | Base: $${precioBaseServicio}`);
    console.log(`- Descuento: -$${montoDescuento} | IVA (21%): +$${montoIVA}`);
    console.log(`- TOTAL FINAL A PAGAR: $${precioFinalTotal}`);
}
console.log('\n');
console.log('\n');

// escenario b (cliente vip con cupo)

nombreCliente = "Carlos Méndez";
servicioSeleccionado = "Colocación de vidrio estándar";
cuposDisponiblesDia = 5;
esClienteVIP = true;
codigoCuponIngresado = "PROMO20";
agendaAbierta = true;

console.log(`ESCENARIO B - ${NOMBRE_NEGOCIO.toUpperCase()} (Cliente vip, con cupo)`);
console.log(`Solicitud de turno para: ${nombreCliente}`);

reservaAutorizada = false;

if (cuposDisponiblesDia > 0 && agendaAbierta === true) {
    reservaAutorizada = true;
    cuposDisponiblesDia--;
    console.log(`[ÉXITO] Turno pre-autorizado. Cupos restantes: ${cuposDisponiblesDia}`);
} else {
    console.log(`[RECHAZADO] No es posible agendar el turno.`);
}

if (reservaAutorizada === true) {
    precioBaseServicio = servicioSeleccionado === "Visita técnica y medición" ? 15000 : 28000;
    let porcentajeDescuento = (esClienteVIP === true || codigoCuponIngresado.trim().toUpperCase() === "PROMO20") ? 0.20 : 0;

    const montoDescuento = precioBaseServicio * porcentajeDescuento;
    const precioConDescuento = precioBaseServicio - montoDescuento;
    const montoIVA = precioConDescuento * IVA_PORCENTAJE;
    const precioFinalTotal = precioConDescuento + montoIVA;

    console.log(`RESUMEN DE FACTURACIÓN:`);
    console.log(`- Servicio: ${servicioSeleccionado} | Base: $${precioBaseServicio}`);
    console.log(`- Descuento: -$${montoDescuento} | IVA (21%): +$${montoIVA}`);
    console.log(`- TOTAL FINAL A PAGAR: $${precioFinalTotal}`);
}
console.log('\n');
console.log('\n');

// escenario c (sin disponibilidad)

nombreCliente = "Roberto Gómez";
servicioSeleccionado = "Visita técnica y medición";
cuposDisponiblesDia = 0;
esClienteVIP = false;
codigoCuponIngresado = "";
agendaAbierta = true;

console.log(`ESCENARIO C - ${NOMBRE_NEGOCIO.toUpperCase()} (Sin cupo)`);
console.log(`Solicitud de turno para: ${nombreCliente}`);

reservaAutorizada = false;

if (cuposDisponiblesDia > 0 && agendaAbierta === true) {
    reservaAutorizada = true;
    cuposDisponiblesDia--;
    console.log(`[ÉXITO] Turno pre-autorizado. Cupos restantes: ${cuposDisponiblesDia}`);
} else {
    console.log(`[RECHAZADO - SIN CUPO] No hay disponibilidad para ${nombreCliente}.`);
    console.log(`Proceso finalizado sin emisión de cobro.`);
}
console.log('\n');
console.log('\n');

// escenario d (mala solicitud, pide algo que no existe)

nombreCliente = "Martín Sosa";
servicioSeleccionado = "Vidrio blindado"; // No existe en catálogo
cuposDisponiblesDia = 4;
agendaAbierta = false;


console.log(`ESCENARIO D - ${NOMBRE_NEGOCIO.toUpperCase()} (BAD REQUEST))`);
console.log(`Solicitud de turno para: ${nombreCliente}`);

const servicioValido =
    servicioSeleccionado === "Visita técnica y medición" ||
    servicioSeleccionado === "Colocación de vidrio estándar";

if (nombreCliente.trim() === "" || !servicioValido) {
    console.log(`[ERROR DE DATOS] El servicio "${servicioSeleccionado}" no existe en el catálogo de ${NOMBRE_NEGOCIO}.`);
} else if (agendaAbierta === false) {
    console.log(`[RECHAZADO - AGENDA CERRADA] El taller no toma turnos para la fecha solicitada.`);
}