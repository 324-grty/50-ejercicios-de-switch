//​Pedir un año y un mes para decir si es bisiesto (solo para febrero).

var anio = Number(prompt("Ingrese el año:"));
var mes = Number(prompt("Ingrese el mes (1-12):"));
var resultado;

switch (mes) {
    case 2:
        // Evaluar si es bisiesto usando switch(true)
        switch (true) {
            case (anio % 400 === 0):
            case (anio % 4 === 0 && anio % 100 !== 0):
                resultado = "Febrero tiene 29 días (Año bisiesto)";
                break;
            default:
                resultado = "Febrero tiene 28 días (No es bisiesto)";
        }
        break;
    default:
        resultado = "Solo se evalúa febrero";
}

alert(resultado);