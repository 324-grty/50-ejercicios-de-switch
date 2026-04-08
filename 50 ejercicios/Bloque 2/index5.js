//​Pedir un código de país (ES, MX, AR, CO) y mostrar su nombre completo.

var codigo = prompt("Ingrese un código de país (ES, MX, AR, CO):").toUpperCase()
var resultado ="";

switch (codigo){
    case "ES":
        resultado ="España"
        break;
    case "MX":
        resultado ="México"
        break;
    case "AR":
        resultado ="Argentina"
        break;
    case "CO":
        resultado ="Colombia"
        break;
    default:
        resultado ="Código de país no válido"
}
alert(resultado)