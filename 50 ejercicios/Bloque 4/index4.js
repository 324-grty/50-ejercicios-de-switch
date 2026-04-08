//​Convertir una moneda (Dólar a: 1: Euro, 2: Yen, 3: Peso).

var moneda = Number(prompt("Ingrese la moneda (1: Euro, 2: Yen, 3: Peso):"))
var resultado = ""

switch (moneda) {
    case 1:
        resultado = "Euro: Q100"
        break;
    case 2:
        resultado = "Yen: Q1000"
        break;
    case 3:
        resultado = "Peso: Q10000"
        break;
    default:
        resultado = "Moneda inválida"
}
alert(resultado)