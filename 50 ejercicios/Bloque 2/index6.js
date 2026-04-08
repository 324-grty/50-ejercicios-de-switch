//​Pedir una fruta y decir de qué color es normalmente. usando switch(true)

var fruta = prompt("Ingrese una fruta:").toLowerCase();
var color;

switch (fruta) {
    case "manzana":
        color = "Rojo";
        break;
    case "banana":
    case "plátano":
        color = "Amarillo";
        break;
    case "naranja":
        color = "Naranja";
        break;
    case "limón":
    case "limon":
        color = "Verde o amarillo";
        break;
    case "uva":
        color = "Morado o verde";
        break;
    case "fresa":
        color = "Rojo";
        break;
    case "sandía":
    case "sandia":
        color = "Verde por fuera, rojo por dentro";
        break;
    default:
        color = "Fruta no reconocida en el sistema";
}

alert("Color: " + color);