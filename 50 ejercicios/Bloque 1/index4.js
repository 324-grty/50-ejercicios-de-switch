//Pedir una estación del año (1-4) y mostrar qué meses la componen.

var estacion = Number(prompt("Ingrese la estacion del (1-4): "))

switch (estacion) {
    case 1:
        alert("La estación 1 es primavera esta compuesta por \nMarzo, Abril, Mayo, Junio")
        break;
    case 2:
        alert("La estación 2 es verano esta compuesta por \nJulio, Agosto, Septiembre, Octubre")
        break;
    case 3:
        alert("La estación 3 es otoño esta compuesta por \nNoviembre, Diciembre")
        break;
    case 4:
        alert("La estación 4 es invierno esta compuesta por \nEnero, Febrero, Marzo, Abril")
        break;
    default:
        alert("El número ingresado no es valido")
        break;
}