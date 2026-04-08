//Pedir un tipo de clima y recomendar una prenda de vestir.

var clima = prompt("Ingrese el tipo de clima (soleado, lluvioso, frío, caluroso):").toLowerCase()
var prenda = ""

switch (clima) {
    case "soleado":
        prenda = "Usa camiseta y gafas de sol"
        break;
    case "lluvioso":
        prenda = "Usa impermeable y botas"
        break;
    case "frío":
    case "frio":
        prenda = "Usa abrigo y bufanda"
        break;
    case "caluroso":
        prenda = "Usa ropa ligera y fresca"
        break;
    default:
        prenda = "Clima no reconocido"
}

alert(prenda)