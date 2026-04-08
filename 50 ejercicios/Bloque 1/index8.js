//​Convertir un número de mes a número de estación (1: Primavera, etc.).

var mes = Number(prompt("Ingrese el número del mes (1-12):"));
var nombreMes;
var estacion;

switch (mes) {
    case 1:
        nombreMes = "Enero";
        estacion = "Invierno";
        break;
    case 2:
        nombreMes = "Febrero";
        estacion = "Invierno";
        break;
    case 3:
        nombreMes = "Marzo";
        estacion = "Primavera";
        break;
    case 4:
        nombreMes = "Abril";
        estacion = "Primavera";
        break;
    case 5:
        nombreMes = "Mayo";
        estacion = "Primavera";
        break;
    case 6:
        nombreMes = "Junio";
        estacion = "Verano";
        break;
    case 7:
        nombreMes = "Julio";
        estacion = "Verano";
        break;
    case 8:
        nombreMes = "Agosto";
        estacion = "Verano";
        break;
    case 9:
        nombreMes = "Septiembre";
        estacion = "Otoño";
        break;
    case 10:
        nombreMes = "Octubre";
        estacion = "Otoño";
        break;
    case 11:
        nombreMes = "Noviembre";
        estacion = "Otoño";
        break;
    case 12:
        nombreMes = "Diciembre";
        estacion = "Invierno";
        break;
    default:
        nombreMes = "Mes inválido";
        estacion = "";
}

alert("Mes: " + nombreMes + "\nEstación: " + estacion);
