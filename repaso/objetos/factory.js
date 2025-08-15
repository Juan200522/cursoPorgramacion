function crearUsuario(email,name) {
  return {
    email,
    name,
    activo: true,
    recuperarClave: function () {
            console.log("Recuperando contrasena");
        }
    }
}   

let user1 = crearUsuario('juan@gmail.com', 'Juan');
let user2 = crearUsuario('felipe@gmail.com', 'Felipe');

console.log(user1,user2);
