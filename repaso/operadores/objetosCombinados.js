// Creacion de arreglo con objetos dentro
let objetosCombinados = [
    {
        nombre: "Juan",
        edad: 19,
        genero: "masculino",
        deporte: "futbol"
    },
    {
        nombre: "Sebas",
        edad: 17,
        genero: "masculino",
        deporte: "celular"
    },
    {
        nombre: "Susana",
        edad: 40,
        genero: "femenino",
        deporte: "dormir"
    }
]

// Recorrido del mismo con ciclo for
for (let i = 0; i < objetosCombinados.length; i++) {
    console.log("======================");
    console.log("Nombre" + objetosCombinados[i].nombre);
    console.log("Edad" + objetosCombinados[i].edad);
    console.log("Genero" + objetosCombinados[i].genero);
    console.log("Deporte" + objetosCombinados[i].deporte);
}

// Creacion de objeto con array dentro
let objetoConArray = {
    nombre: "objeto con array",
    array: ["abeja" , "vaca" ,"cerdo" , "caballo"]
}

console.log("========== Recorrido con ciclo forEach ===========");

// Recorrido del objeto con ciclo forEach
objetoConArray.array.forEach((elementos) => {
    console.log(elementos);
});

console.log("=========== Recorrido con ciclo for ==========");

// Recorrido del objeto con ciclo for
for (let i = 0; i < objetoConArray.array.length; i++) {
    console.log(objetoConArray.array[i]);
    
    
}