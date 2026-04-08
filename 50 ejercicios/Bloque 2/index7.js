//​Clasificar animales por grupo: (Perro: Mamífero, Águila: Ave, etc.). usando switch(true)

var animal = prompt("Ingrese un animal:").toLowerCase();
var grupo;

switch (true){
    case (animal === "perro"):
        grupo = "Mamífero";
        break;
    case (animal === "águila"):
        grupo = "Ave";
        break;
    case (animal === "gato"):
        grupo = "Carnívoro";
        break;
    case (animal === "ratón"):
        grupo = "Rodentífero";
        break;
    case (animal === "vaca"):
        grupo = "Mamífero";
        break;
    case (animal === "caballo"):
        grupo = "Mamífero";
        break;
    case (animal === "elefante"):
        grupo = "Mamífero";
        break;
    default:
        grupo = "Animal no reconocido en el sistema";
}
alert("Grupo: " + grupo);