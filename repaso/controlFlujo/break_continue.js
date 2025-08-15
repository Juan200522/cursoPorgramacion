let numero = 0;

while (numero < 6) {
    numero ++;

    if (numero === 2) {
        continue;
    }

    if (numero === 4) {
        break;
    }

    console.log(numero);
    
}

console.log("Ya estas fuera de la funcion");
