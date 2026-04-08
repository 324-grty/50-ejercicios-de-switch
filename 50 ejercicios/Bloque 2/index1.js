//​Pedir una letra y decir si es una vocal o consonante.

var letra = prompt("Ingrese una letra:").toLowerCase();
var resultado;

switch (letra) {
    case "a":
    case "e":
    case "i":
    case "o":
    case "u":
        resultado = "Es una vocal";
        break;
    case "b": case "c": case "d": case "f": case "g":
    case "h": case "j": case "k": case "l": case "m":
    case "n": case "ñ": case "p": case "q": case "r":
    case "s": case "t": case "v": case "w": case "x":
    case "y": case "z":
        resultado = "Es una consonante";
        break;
    default:
        resultado = "Entrada inválida";
}

alert(resultado)