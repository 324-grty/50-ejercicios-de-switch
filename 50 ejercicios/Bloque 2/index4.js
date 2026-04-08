//​Clasificar una edad por etapas: (0: Bebé, 1: Niño, 2: Adolescente, 3: Adulto). usando switch(true)

var edad = Number(prompt("Ingrese su edad: "))//Number() convierte el valor ingresado por el usuario 
// a un número, ya que prompt devuelve un string por defecto
var resultado = "";

switch (true){//true es un valor booleano que se usa para comparar con otros valores booleanos 
// (que es un blooeano en javascript por lo que no necesitamos el == para compararlos) si el valor es true, 
// entonces ejecutará el código dentro del switch
    case (edad >= 0 && edad <= 2):
        resultado = "Bebé"
        break;
    case (edad >= 3 && edad <= 12):
        resultado = "Niño"
        break;
    case (edad >= 13 && edad <= 19):
        resultado = "Adolescente"
        break;
    case (edad >= 20):
        resultado = "Adulto"
        break;
    default:
        resultado = "Edad inválida"
        break;
}
alert(resultado)