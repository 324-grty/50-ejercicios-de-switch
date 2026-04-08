//Pedir una tecla de dirección (W, A, S, D) y decir hacia dónde se mueve el personaje.

var direccion = prompt("Ingrese una tecla de dirección (W, A, S, D):").toUpperCase()
var resultado =""

switch (direccion){
    case "W":
        resultado ="Hacia arriba"
        break;
    case "A":
        resultado ="Hacia la izquierda"
        break;
    case "S":
        resultado ="Hacia abajo"
        break;
    case "D":
        resultado ="Hacia la derecha"
        break;
    default:
        resultado ="Dirección inválida"
}
alert(resultado)