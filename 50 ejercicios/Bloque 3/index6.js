//​Sistema de videojuegos: Elegir dificultad (1: Fácil, 2: Medio, 3: Difícil).

var opcion = Number(prompt(
    "Seleccione la dificultad:\n" + // + para concatenar strings y \n para salto de línea
    "1: Fácil\n" +
    "2: Medio\n" +
    "3: Difícil"
))
var resultado = ""
switch (opcion) {
    case 1:
        resultado = "Fácil"
        break;
    case 2:
        resultado = "Medio"
        break;
    case 3:
        resultado = "Difícil"
        break;
    default:
        resultado = "Dificultad inválida"
}
alert("Dificultad seleccionada: " + resultado)