//Convertir grados Celsius a: (1: Fahrenheit, 2: Kelvin)

var grados = Number(prompt("Ingrese el grado Celsius:"))
var resultado = ""

switch (grados) {
    case 1:
        resultado = "Fahrenheit: " + (grados * 9 / 5 + 32)
        break;
    case 2:
        resultado = "Kelvin: " + (grados + 273.15)
        break;
    default:
        resultado = "Grado inválido"
}
alert(resultado)