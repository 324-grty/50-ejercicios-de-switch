//​Convertir una distancia de metros a: (1: cm, 2: mm, 3: km).

var metros = Number(prompt("Ingrese la distancia en metros:"))
var resultado = ""

switch (metros) {
    case 1:
        resultado = "Centímetros: " + (metros * 100)
        break;
    case 2:
        resultado = "Milímetros: " + (metros * 1000)
        break;
    case 3:
        resultado = "Kilómetros: " + (metros * 1000000)
        break;
    default:
        resultado = "Distancia inválida"
}
alert(resultado)