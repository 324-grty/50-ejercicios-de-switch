//​Clasificar una nota (A, B, C, D, F) en "Excelente", "Bueno", etc.

var nota = prompt("Ingrese una nota (A, B, C, D, F):").toUpperCase()
var resultado = "";

switch (nota){
    case "A":
        resultado = "Excelente"
        break;
    case "B":
        resultado = "Bueno"
        break;
    case "C":
        resultado = "Regular"
        break;
    case "D":
        resultado = "Bajo"
        break;
    case "F":
        resultado = "Insuficiente"
        break;
    default:
        resultado = "Nota inválida"
        break;
}
alert(resultado)