//​Elegir un superhéroe y mostrar su poder principal.

var opcion = Number(prompt(
    "Seleccione un superhéroe:\n" + // + para concatenar strings y \n para salto de línea
    "1: Spiderman\n" +
    "2: Iron Man\n" +
    "3: Hulk\n" +
    "4: Thor\n" +
    "5: Batman\n" +
    "6: Superman\n" +
    "7: Wonder Woman\n" +
    "8: Captain America\n" +
    "9: Black Widow\n" +
    "10: The Flash\n" +
    "11: Aquaman\n" +
    "12: Deadpool\n" +
    "Seleccione una opción:"
))
var poder = ""
switch (opcion) {
    case 1:
        poder = "Spiderman: Web"
        break;
    case 2:
        poder = "Iron Man: Espada"
        break;
    case 3:
        poder = "Hulk: Cazador"
        break;
    case 4:
        poder = "Thor: Espada"
        break;
    case 5:
        poder = "Batman: Cazador"
        break;
    case 6:
        poder = "Superman: Cazador"
        break;
    case 7:
        poder = "Wonder Woman: Cazador"
        break;
    case 8:
        poder = "Captain America: Cazador"
        break;
    case 9:
        poder = "Black Widow: Cazador"
        break;
    case 10:
        poder = "The Flash: Cazador"
        break;
    case 11:
        poder = "Aquaman: Cazador"
        break;
    case 12:
        poder = "Deadpool: Cazador"
        break;
    default:
        poder = "Superhéroe inválido"
}
alert("Poder: " + poder)