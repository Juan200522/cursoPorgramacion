function operacion() {
    let numero1 = parseFloat(document.getElementById('num1').value);
    let numero2 = parseFloat(document.getElementById('num2').value);
    let opcion = document.getElementById('opcion').value;
    let parrafo = '';

    if (numero1 < 0 || numero2 < 0) {
        alert("No se puede operar con numeros negativos")
    }else{
        switch (opcion) {
            case '+':
                parrafo = numero1 + numero2;
                console.log("La suma de los dos numeros es:" + parrafo);
                break;
            case '-':
                parrafo = numero1 - numero2;
                console.log("La resta de los dos numeros es:" + parrafo);
                break;
            case '*':
                parrafo = numero1 * numero2;
                console.log("La multiplicacion de los dos numeros es:" + parrafo);
                break;
            case '/':
                if (numero2 !== 0) {
                        parrafo = numero1 / numero2;
                    } else {
                        parrafo = 'No se puede dividir entre cero';
                    }
                break;
            default:
        }
    }
    

    document.getElementById("parrafo").textContent = "Resultado:" + parrafo;
}