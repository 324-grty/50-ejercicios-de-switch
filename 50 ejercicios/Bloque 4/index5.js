//​Pedir una figura geométrica y preguntar qué cálculo desea (Área o Perímetro).

var figura = prompt("Ingrese una figura geométrica:").toLowerCase()
var resultado = ""

switch (figura) {
    case "círculo":
        resultado = "Área: Q" + (Math.PI * Math.pow(figura.length, 2))
        break;
    case "triángulo":
        resultado = "Área: Q" + (Math.sqrt(Math.pow(figura.length, 2) - Math.pow(figura.width, 2)) / 2)
        break;
    case "cuadrado":
        resultado = "Perímetro: Q" + (2 * figura.length)
        break;
    case "rectángulo":
        resultado = "Perímetro: Q" + (2 * (figura.length + figura.width))
        break;
    default:
        resultado = "Figura inválida"
}
alert(resultado)