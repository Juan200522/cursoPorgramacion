const user = { id:1};

user.name = 'Juan';
user.guardar = function () {
    console.log('Guardando ' , user.name);
}

user.guardar();

delete user.name;
delete user.guardar;

console.log(user);

// El metodo de Object freeze funciona para no poderle agregar
// ni cambiar valores del objeto
//const user1 = Object.freeze();

// El metodo de Object seal sirve para cambiarle solo los valores 
// de las propiedades creadas en el objeto
const user1 = Object.seal({id:1});
user1.name = 'Felipe';
user1.id = 2;
console.log(user1);


