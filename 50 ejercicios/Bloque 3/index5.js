//Elegir un idioma (EN, ES, FR) y mostrar un saludo.

var idioma = prompt("Ingrese un idioma (EN, ES, FR):").toUpperCase()
var saludo = ""

switch (idioma) {
    case "EN":
        saludo = "Hello"
        break;
    case "ES":
        saludo = "Hola"
        break;
    case "FR":
        saludo = "Bonjour"
        break;
    default:
        saludo = "Idioma inválido"
}
alert(saludo)