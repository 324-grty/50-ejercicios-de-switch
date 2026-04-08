//​Pedir una hora (0-23) y clasificar en: "Madrugada", "Mañana", "Tarde" o "Noche".

var hora = Number(prompt("Ingrese una hora (0-23):"));
var resultado;

switch (true) { //true es un valor booleano que se usa para comparar con otros valores booleanos 
// (que es un blooeano en javascript por lo que no necesitamos el == para compararlos) si el valor es true, entonces ejecutará el código dentro del switch
    case (hora >= 0 && hora <= 5):
        resultado = "Madrugada";
        break;
    case (hora >= 6 && hora <= 11):
        resultado = "Mañana";
        break;
    case (hora >= 12 && hora <= 17):
        resultado = "Tarde";
        break;
    case (hora >= 18 && hora <= 23):
        resultado = "Noche";
        break;
    default:
        resultado = "Hora inválida"
        break;
}

alert(resultado) //mostrar el resultado en la ventana de alertas