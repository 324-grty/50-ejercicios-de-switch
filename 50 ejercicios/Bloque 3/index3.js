//​Pedir un color (Rojo, Amarillo, Verde) y decir qué debe hacer un conductor.

var color = prompt("Ingrese un colot (Rojo, Amarillo, Verde):").toLowerCase()
var resultado =""

switch (color){
    case "rojo":
        resultado ="Detenerse"
        break;
    case "amarillo":
        resultado ="Vajar a la velocidad"
        break;
    case "verde":
        resultado ="Mantener la velocidad"
        break;
    default:
        resultado ="Color inválido"
}
alert(resultado)