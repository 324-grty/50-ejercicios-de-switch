//Pedir un día de la semana y decir si es "Laboral" o "Fin de semana".

var dia =Number((prompt("Ingrese un dia de la semana (1-7): ")))

switch (dia) {
    case 1:
        alert("Lunes es dias.\nLaboral")
        break;
    case 2:
        alert("Martes es dia.\nLaboral")
        break;
    case 3:
        alert("Miercoles es dia.\nLaboral")
        break;
    case 4:
        alert("Jueves es dia.\nLaboral")
        break;
    case 5:
        alert("Viernes es dia.\nLaboral")
        break;
    case 6:
        alert("Sabado es dia.\nLaboral")
        break;
    case 7:
        alert("Domingo es dia.\nFin de semana")
        break;
    default:
        alert("El número ingresado no es valido")
        break;
}