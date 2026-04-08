//​Clasificar un instrumento musical por su familia (Cuerda, Viento, Percusión).

var instrumento = prompt("Ingrese un instrumento musical: ").toLocaleLowerCase()
var familia = ""

switch (instrumento) {
    case "cuerda":
    case "guitarra":
    case "violin":
    case "viola":
    case "arpa":
    case "bajo":
        familia = "Cuerda"
        break;
    case "viento":
    case "flauta":
    case "trompeta":
    case "saxofon":
    case "clarinet":
        familia = "Viento"
        break;
    case "percusion":
    case "bombo":
    case "Tambor":
    case "bateria":
    case "maracas":
    case "xilofono":
        familia = "Percusión"
        break;
    default:
        familia = "Instrumento no reconocido"
}
alert("El instrumento " + instrumento + " pertenece a la familia de los " + familia)