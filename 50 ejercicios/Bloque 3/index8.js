//Elegir un método de pago (Efectivo, Tarjeta, Cheque) y mostrar el recargo.

var opcion = Number(prompt(
    "Seleccione el método de pago:\n" + // + para concatenar strings y \n para salto de línea
    "1: Efectivo\n" +
    "2: Tarjeta\n" +
    "3: Cheque"
))
var recargo = ""
switch (opcion) {
    case 1:
        recargo = "Efectivo: Q10"
        break;
    case 2:
        recargo = "Tarjeta: Q10"
        break;
    case 3:
        recargo = "Cheque: Q10"
        break;
    default:
        recargo = "Método de pago inválido"
}
alert("Recargo: " + recargo)