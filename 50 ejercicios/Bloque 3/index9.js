//​Menú de configuración: (1: Brillo, 2: Sonido, 3: Red) y pedir el nivel.

var opcion = Number(prompt("MENÚ DE CONFIGURACIÓN\n" +
    "1: Brillo\n" +
    "2: Sonido\n" +
    "3: Red\n" +
    "Seleccione una opción:"
))

var nivel = Number(prompt("Ingrese el nivel del " + opcion + ": "))
var resultado = ""

switch (opcion) {
    case 1:
        resultado = "Brillo: " + nivel
        break;
    case 2:
        resultado = "Sonido: " + nivel
        break;
    case 3:
        resultado = "Red: " + nivel
        break;
    default:
        resultado = "Opción inválida"
}
alert(resultado)