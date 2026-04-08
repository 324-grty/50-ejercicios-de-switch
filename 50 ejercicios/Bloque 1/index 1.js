var dias = Number(prompt("Ingrese un numero del 1 al 7 para saber el dia de la semana: "))

switch (dias) {
    case 1:
        alert("Hoy es Lunes")
        break;
    case 2:
        alert("Hoy es Martes")
        break;
    case 3:
        alert("Hoy es Miercoles")
        break;
    case 4:
        alert("Hoy es Jueves")
        break;
    case 5:
        alert("Hoy es Viernes")
        break;
    case 6:
        alert("Hoy es Sabado")
        break;
    case 7:
        alert("Hoy es Domingo")
        break;
    default:
        alert("El numero ingresado no es valido")
}