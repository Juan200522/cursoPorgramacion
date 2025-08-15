// Creacion de objetos
let objeto = {
    nombre: "juan",
    edad: 19,
    comidaFavorita: "Ensalada Frutas",
    DeporteFavorito: "Futbol",

}

console.log(objeto);

// Accediendo a un elemento en especifico 
console.log(objeto.DeporteFavorito);

// Cambiando el contenido de un elemento
objeto.DeporteFavorito = "Voleibol"

console.log(objeto);

// Agregar nuevo elemento al objeto
objeto.peliculaFavorita = "soul"

console.log(objeto);

// Eliminar elemento del objeto
delete objeto.peliculaFavorita

console.log(objeto);

// recorriendo objeto para que imprima de la siguiente manera:
//nombre juan
//edad 19
//comidaFavorita Ensalada Frutas
//DeporteFavorito Voleibol
for (let clave in objeto) {
    console.log(clave , objeto[clave]);
}

