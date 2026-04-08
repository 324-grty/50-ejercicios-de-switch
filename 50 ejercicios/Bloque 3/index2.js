//​Menú de un cajero: (1: Ver saldo, 2: Retirar, 3: Depositar, 4: Salir).

var opcion = Number(prompt("MENÚ DE CAJERO\n" + // + para concatenar strings y \n para salto de línea
    "1: Ver saldo\n" +
    "2: Retirar\n" +
    "3: Depositar\n" +
    "4: Salir\n" +
    "Seleccione una opción:"
))

var saldo = Number(prompt("Ingrese su saldo:"))
var resultado;

switch (opcion) {
    case 1:
        resultado = "Saldo: " + saldo
        break;
    case 2:
        saldo = saldo - 100;
        resultado = "Retirado: " + 100
        break;
    case 3:
        saldo = saldo + 100;
        resultado = "Depositado: " + 100
        break;
    case 4:
        resultado = "Saliendo del cajero"
        break;
    default:
        resultado = "Opción inválida"
}

alert(resultado)