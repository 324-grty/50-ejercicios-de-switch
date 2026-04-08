//​Pedir un número de un dígito (0-9) y mostrar su nombre en palabras.

var digito = Number(prompt("Ingrese un número de un dígito (0-9):"))
var resultado = ""

switch (digito) {
    case 0:
        resultado = "Cero"
        break;
    case 1:
        resultado = "Uno"
        break;
    case 2:
        resultado = "Dos"
        break;
    case 3:
        resultado = "Tres"
        break;
    case 4:
        resultado = "Cuatro"
        break;
    case 5:
        resultado = "Cinco"
        break;
    case 6:
        resultado = "Seis"
        break;
    case 7:
        resultado = "Siete"
        break;
    case 8:
        resultado = "Ocho"
        break;
    case 9:
        resultado = "Nueve"
        break;
    default:
        resultado = "Número inválido"
}
alert(resultado)