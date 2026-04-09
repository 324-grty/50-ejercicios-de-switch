//Sumar los primeros N números naturales (donde N lo da el usuario). con while

var n = Number(prompt("Ingrese un número: "))
var i = 1
var suma = 0

while (i <= n) {
    suma = suma + i
    i++
}

alert("La suma de los primeros " + n + " números naturales es: " + suma)