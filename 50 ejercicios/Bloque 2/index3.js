//​Pedir un tipo de vehículo (Coche, Moto, Camión) y decir cuántas ruedas tiene.

var tipo = prompt("Ingrese un tipo de vehiculo (coche, moto, camion): ").toLowerCase()
var resultado = "";

switch (tipo){
    case "coche":
        resultado = "Un coche tiene 4 ruedads"
        break;
    case "moto":
        resultado = "Un moto tien 2 reuedas"
        break;
    case "camion":
        resultado = "Un camion tiene 6 ruedas"
        break;
    default:
        resultado = "Tipo de vehiculo no valido"
}
alert(resultado)