//​Mostrar la tabla de multiplicar de un número X (del 1 al 10). con while

var tabla = Number(prompt("Ingrese un numero para mostrar su tabla de multiplicar: "))
var i=1

while(i<=10){
    console.log(tabla + " X " + i + " = " + tabla*i)
    i++
}
