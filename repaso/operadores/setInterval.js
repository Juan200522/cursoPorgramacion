const intervalo = setInterval(() => {
    console.log("Esto se ejecuta repetidamente");
}, 1000);

setTimeout(() => {
    clearInterval(intervalo); // Detiene el intervalo después de 5 segundos
    console.log("Intervalo detenido");
}, 5000);