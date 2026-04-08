//convertir segundos a: (1: Minutos, 2: Horas).

var segundos = Number(prompt("Ingrese el número de segundos:"))
var resultado = ""

switch (segundos) {
    case 1:
        resultado = "Minutos: " + (segundos / 60)
        break;
    case 2:
        resultado = "Horas: " + (segundos / 3600)
        break;
    default:
        resultado = "Segundos inválidos"
}
alert(resultado)