/**
 * Crear un algoritmo que tome un array de objetos y devuelve un array de pares
 */

 let pares = [
     [1, {name: 'Nicolas'}],
     [2, {name: 'Juan'}],
     [3, {name: 'Felipe'}],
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



function toCollection(array) {
    let collection = [];
    for(idx in array){
        let elemento = array[idx];
        collection[idx] = elemento[1];
        collection[idx].id = elemento[0] 
    }

    return collection;

}

let resultado = toCollection(pares)
console.log(resultado);