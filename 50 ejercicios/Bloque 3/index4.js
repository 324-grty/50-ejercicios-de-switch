//​Menú de restaurante: (1: Pizza, 2: Hamburguesa, 3: Ensalada) y mostrar el precio.

var opcion = Number(prompt("MENÚ DE RESTAURANTE\n" +
    "1: Pizza\n" +
    "2: Hamburguesa\n" +
    "3: Ensalada\n" +
    "Seleccione una opción:"
))

var precio = Number(prompt("Ingrese el precio de la opcion seleccionada: "))
var resultado = ""

switch (opcion) {
    case 1:
        resultado = "Pizza: Q" + precio
        break;
    case 2:
        resultado = "Hamburguesa: Q" + precio
        break;
    case 3:
        resultado = "Ensalada: Q" + precio
        break;
    default:
        resultado = "Opción inválida"
}
alert(resultado)