// Creacion de un arreglo
let arreglo = ["juan" , "morera" , "felipe"]

// Agregar nuevo elemento al final del arreglo
arreglo.push("ulcue")

// Agregar elemento al principio del arreglo
arreglo.unshift("sebas")

console.log(arreglo);

// Elimina el ultimo elemento del arreglo
arreglo.pop()

console.log(arreglo);
// Elimina el primer elemento del arreglo
arreglo.shift()

console.log(arreglo);

// Recorriendo cada elemento del arreglos e imprimiendolo con bucle foreach
arreglo.forEach((elementos) => {
    console.log(elementos);
    
});

for (let i = 0; i < arreglo.length; i++) {
    console.log(arreglo[i]);
    
}






