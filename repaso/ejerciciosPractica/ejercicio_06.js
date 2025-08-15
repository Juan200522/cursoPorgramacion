// Crea un algortimo que devuelva la cantidad de
// numeros positivos de un arreglo

let arreglo = [2,5,7,15,-5,-100,55]

function cuantosPositivos(arr) {
    let contador = 0;
    for (numero of arr) {
        if (numero >= 0) {
            contador++;
        }
        
    }

    return contador;

    
    
}

let resultado = cuantosPositivos(arreglo)
console.log(resultado);
