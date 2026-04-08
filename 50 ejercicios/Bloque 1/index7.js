//​Pedir un mes y decir a qué trimestre del año pertenece.

var mes = Number(prompt("Ingrese el número del mes (1-12):"));
var nombreMes;
var trimestre;

switch (mes) {
    case 1:
        nombreMes = "Enero";
        trimestre = "Primer trimestre";
        break;
    case 2:
        nombreMes = "Febrero";
        trimestre = "Primer trimestre";
        break;
    case 3:
        nombreMes = "Marzo";
        trimestre = "Primer trimestre";
        break;
    case 4:
        nombreMes = "Abril";
        trimestre = "Segundo trimestre";
        break;
    case 5:
        nombreMes = "Mayo";
        trimestre = "Segundo trimestre";
        break;
    case 6:
        nombreMes = "Junio";
        trimestre = "Segundo trimestre";
        break;
    case 7:
        nombreMes = "Julio";
        trimestre = "Tercer trimestre";
        break;
    case 8:
        nombreMes = "Agosto";
        trimestre = "Tercer trimestre";
        break;
    case 9:
        nombreMes = "Septiembre";
        trimestre = "Tercer trimestre";
        break;
    case 10:
        nombreMes = "Octubre";
        trimestre = "Cuarto trimestre";
        break;
    case 11:
        nombreMes = "Noviembre";
        trimestre = "Cuarto trimestre";
        break;
    case 12:
        nombreMes = "Diciembre";
        trimestre = "Cuarto trimestre";
        break;
    default:
        nombreMes = "Mes inválido";
        trimestre = "";
}

if (trimestre !== "") {
    alert("Mes: " + nombreMes + "\nPertenece al: " + trimestre);
} else {
    alert(nombreMes);
}