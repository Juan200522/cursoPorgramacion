/**
 * Crear un algoritmo que tome un array de objetos y devuelve un array de pares
 */

 let pares = [
     [1, {id: 1, name: 'Nicolas'}],
     [2, {id: 2, name: 'Juan'}],
     [3, {id: 3, name: 'Felipe'}],
 ]

let array = [{
    id : 1,
    name : 'Nicolas'
}, {
    id : 2,
    name : 'Juan'
}, {
    id : 3,
    name : 'Felipe'
}];


function toParis(arr) {
    let pares = [];
    for(idx in array){
        let elemento = array[idx];
        pares[idx] = [elemento.id , elemento];
    }

    return pares;
}

let resultado = toParis(array)
console.log(resultado);