//​Multiplicar números ingresados por el usuario hasta que el producto sea mayor a 500.
//. con while

var producto = 1
var numero

while (producto <= 500) {
    numero = Number(prompt("Ingrese un número: "));
    producto = producto * numero
}

alert("El producto final es: " + producto)
