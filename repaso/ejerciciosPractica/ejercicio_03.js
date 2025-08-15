/**
 * Indice validar que no sea menor a cero
 * y que el elemento exista en el array
 */

function getbyIdx(arr,idx) {
        if (idx < 0 || arr.length <= idx) {
            console.log("El indice ingresado es incorrecto");
        }else{
            console.log(arr[idx]);
        }
}
console.log(getbyIdx([4,5,6,7,9,56,3] , -2));
 

