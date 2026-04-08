//Pedir una letra (L, M, X, J, V, S, D) y mostrar el día completo.

var letra = prompt("Ingrese una letra (L, M, X, J, V, S, D):").toUpperCase() //Para convertir a mayúsculas
var dia;

switch (letra) {
    case "L":
        dia = "Lunes";
        break;
    case "M":
        dia = "Martes";
        break;
    case "X":
        dia = "Miércoles";
        break;
    case "J":
        dia = "Jueves";
        break;
    case "V":
        dia = "Viernes";
        break;
    case "S":
        dia = "Sábado";
        break;
    case "D":
        dia = "Domingo";
        break;
    default:
        dia = "Letra inválida";
}

alert(dia);