//Crear un menú de calculadora: (1: Suma, 2: Resta, 3: Multiplicación, 4: División).

var opcion = Number(prompt(
    "MENÚ DE CALCULADORA\n" +
    "1: Suma\n" +
    "2: Resta\n" +
    "3: Multiplicación\n" +
    "4: División\n" +
    "Seleccione una opción:"
));

var num1 = Number(prompt("Ingrese el primer número:"));
var num2 = Number(prompt("Ingrese el segundo número:"));
var resultado;

switch (opcion) {
    case 1:
        resultado = num1 + num2;
        break;
    case 2:
        resultado = num1 - num2;
        break;
    case 3:
        resultado = num1 * num2;
        break;
    case 4:
        // evitar división por 0 usando switch(true)
        switch (true) {
            case (num2 === 0):
                resultado = "No se puede dividir entre 0";
                break;
            default:
                resultado = num1 / num2;
        }
        break;
    default:
        resultado = "Opción inválida";
}

alert("Resultado: " + resultado);