//​Clasificar un ángulo: (90: Recto, 180: Llano, etc.).

var angulo = Number(prompt("Ingrese un ángulo (90, 180, 270, etc.):"))
var resultado = ""

switch (angulo) {
    case 90:
        resultado = "Recto"
        break;
    case 180:
        resultado = "Llano"
        break;
    case 270:
        resultado = "Vertical"
        break;
    default:
        resultado = "Ángulo inválido"
}
alert(resultado)