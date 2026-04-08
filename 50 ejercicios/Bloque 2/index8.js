//Pedir una talla (S, M, L, XL) y mostrar su significado en texto.

var talla = prompt("Ingrese una talla (S, M, L, XL):").toUpperCase()
var resultado ="";

switch(talla){
    case "S":
        resultado ="Sexo masculino"
        break;
    case "M":
        resultado ="Sexo masculino"
        break;
    case "L":
        resultado ="Sexo femenino"
        break;
    case "XL":
        resultado ="Sexo masculino"
        break;
    default:
        resultado ="Talla no válida"
}
alert("Resultado: " + resultado)