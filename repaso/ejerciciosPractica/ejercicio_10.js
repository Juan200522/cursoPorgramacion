/**
 *  Crear un array de longitud N, y que sus elemenos
 *  sean de uno hasta n
 */

let longitud = 7;

function crearArray(n) {
    let array = [];
    for (let i = 1; i <= n; i++) {
        array.push(i);
        console.log(array[i]);
    }

    return array
}

let resultado = crearArray(longitud);

console.log(resultado);
