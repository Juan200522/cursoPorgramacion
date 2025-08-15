const seccionSeleccionarAtaque = document.getElementById('seccion-ataque')
const seccionSeleccionReiniciar = document.getElementById('reiniciar')
const botonMascotaJugador = document.getElementById('boton-mascotas')

const botonReiniciar = document.getElementById('boton-reiniciar')

const seccionSeleccionarMascota = document.getElementById('seccion-mascota')

const spanMascotaEnemigo = document.getElementById('mascota-enemigo')

const spanVidasJugador = document.getElementById('vidas-jugador')    
const spanVidasEnemigo = document.getElementById('vidas-enemigo')

const sectionMensajes = document.getElementById('resultado')
const ataquesDelJugador = document.getElementById('ataque-del-jugador')
const ataquesDelEnemigo = document.getElementById('ataque-del-enemigo')
const contenedorTarjetas = document.getElementById('contenedorTarjetas')

const contenedorAtaques = document.getElementById('contenedorAtaques')

const seccionVerMapa = document.getElementById('ver-mapa')
const mapa = document.getElementById('mapa')

let mokepones = []
let ataqueJugador = []
let ataqueEnemigo = []
let hipodoge 
let capipepo 
let ratigueya
let mascotaJugador
let mascotaJugadorObjeto
let opcionDeMokepones
let ataquesMokeponesEnemigo
let opcionAtaques
let bontonPoderFuego 
let bontonPoderAgua 
let bontonPoderTierra 
let botones = []
let indexAtaqueEnemigo
let indexAtaqueJugador
let victoriasJugador = 0
let victoriasEnemigo = 0
let vidasJugador = 3   
let vidasEnemigo = 3
let lienzo = mapa.getContext("2d")
let intervalo
let mapaBackground = new Image()
mapaBackground.src = '../imagenes/mokemap.webp'
let alturaQueBuscamos
let anchoDelMapa = window.innerWidth - 20
const anchoMaximoMapa = 350

if (anchoDelMapa > anchoMaximoMapa) {
    anchoDelMapa = anchoMaximoMapa - 20
}
alturaQueBuscamos = anchoDelMapa * 600 / 800

mapa.width = anchoDelMapa
mapa.height = alturaQueBuscamos

class Mokepon {
    constructor(nombre , foto , vidas , fotoMapa){
        this.nombre = nombre 
        this.foto = foto
        this.vidas = vidas 
        this.ataques = []
        this.ancho = 40
        this.alto = 40
        this.x = aleaotrio( 0 , mapa.width - this.ancho)
        this.y = aleaotrio( 0 , mapa.height - this.alto)
        this.mapaFoto = new Image()
        this.mapaFoto.src = fotoMapa
        this.velocidadX = 0
        this.velocidadY = 0
    }

    pintarMokepon() {
        lienzo.drawImage(
            this.mapaFoto,
            this.x,
            this.y,
            this.ancho,
            this.alto
        )   
    }
}

let Hipodoge = new Mokepon('hipodoge' , './imagenes/hipodoge_attack.webp' , 5 , '../imagenes/caraHipodoge.png')
let Capipepo = new Mokepon('capipepo' , '../imagenes/capipepo.png' , 5 , '../imagenes/caraCapipepo.webp')
let Ratigueya = new Mokepon('ratigueya' , './imagenes/mokepon_ratigueya.webp' , 5 , '../imagenes/caraRatigueya.webp')

let HipodogeEnemigo = new Mokepon('hipodoge' , './imagenes/hipodoge_attack.webp' , 5 , '../imagenes/caraHipodoge.png')
let CapipepoEnemigo = new Mokepon('capipepo' , '../imagenes/capipepo.png' , 5 , '../imagenes/caraCapipepo.webp')
let RatigueyaEnemigo = new Mokepon('ratigueya' , './imagenes/mokepon_ratigueya.webp' , 5 , '../imagenes/caraRatigueya.webp')

Hipodoge.ataques.push(
    { nombre: '💧' , id: 'boton-agua' },
    { nombre: '💧' , id: 'boton-agua' },
    { nombre: '💧' , id: 'boton-agua' },
    { nombre: '🔥' , id: 'boton-fuego' },
    { nombre: '🌱' , id: 'boton-tierra' }
)

HipodogeEnemigo.ataques.push(
    { nombre: '💧' , id: 'boton-agua' },
    { nombre: '💧' , id: 'boton-agua' },
    { nombre: '💧' , id: 'boton-agua' },
    { nombre: '🔥' , id: 'boton-fuego' },
    { nombre: '🌱' , id: 'boton-tierra' }
)

Capipepo.ataques.push(
    { nombre: '🌱' , id: 'boton-tierra' },
    { nombre: '🌱' , id: 'boton-tierra' },
    { nombre: '🌱' , id: 'boton-tierra' },
    { nombre: '💧' , id: 'boton-agua' },
    { nombre: '🔥' , id: 'boton-fuego' },
)

CapipepoEnemigo.ataques.push(
    { nombre: '🌱' , id: 'boton-tierra' },
    { nombre: '🌱' , id: 'boton-tierra' },
    { nombre: '🌱' , id: 'boton-tierra' },
    { nombre: '💧' , id: 'boton-agua' },
    { nombre: '🔥' , id: 'boton-fuego' },
)

Ratigueya.ataques.push(
    { nombre: '🔥' , id: 'boton-fuego' },
    { nombre: '🔥' , id: 'boton-fuego' },
    { nombre: '🔥' , id: 'boton-fuego' },
    { nombre: '💧' , id: 'boton-agua' },
    { nombre: '🌱' , id: 'boton-tierra' }
)

RatigueyaEnemigo.ataques.push(
    { nombre: '🔥' , id: 'boton-fuego' },
    { nombre: '🔥' , id: 'boton-fuego' },
    { nombre: '🔥' , id: 'boton-fuego' },
    { nombre: '💧' , id: 'boton-agua' },
    { nombre: '🌱' , id: 'boton-tierra' }
)

mokepones.push(Hipodoge, Capipepo, Ratigueya)


// mokepones.push(Hipodoge , Capipepo , Ratigueya)     
// console.log(mokepones);

// ------------------------------ SECCION DE BOTONES ----------------------------

function cargarDocumento() {

    
    seccionSeleccionarAtaque.style.display = 'none'

    seccionVerMapa.style.display = 'none'

    mokepones.forEach((mokepon) =>{
        opcionDeMokepones = `
        <input type="radio" name="mascota" id=${mokepon.nombre}>
        <label class="tarjetasMokepon" for=${mokepon.nombre}>
                <p>${mokepon.nombre}</p>
                <img src=${mokepon.foto} alt=${mokepon.nombre} >
        </label>
        `

        contenedorTarjetas.innerHTML += opcionDeMokepones

        hipodoge = document.getElementById('hipodoge')
        capipepo = document.getElementById('capipepo')
        ratigueya = document.getElementById('ratigueya')

    })

    seccionSeleccionReiniciar.style.display = 'none'

    
    // document.getElementById sirve para llamar a un elemento del documento html por su id
    // addEventListener sirve para darle un evento al a un boton ya sea el evento click y u otro evento
    botonMascotaJugador.addEventListener('click' , seleccionarMascotaJugador)

    botonReiniciar.addEventListener('click' , reiniciarJuego)

}

// ------------------------------ SECCION DE SELECCION DE MASCOTAS JUGADOR --------------------
function seleccionarMascotaJugador(){

    
    seccionSeleccionarMascota.style.display = 'none'

    let spanMascotaJugador = document.getElementById('mascota-jugador')

    // checked valida si la opcion esta seleccionada
    if ( hipodoge.checked) {
        // innerHTML fuciona para cambiar el contenido de un elemento dentro de tu documento html
        spanMascotaJugador.innerHTML = hipodoge.id
        mascotaJugador = hipodoge.id
    }else if(capipepo.checked){
        spanMascotaJugador.innerHTML = capipepo.id
        mascotaJugador = capipepo.id
    }else if(ratigueya.checked){
        spanMascotaJugador.innerHTML = ratigueya.id
        mascotaJugador = ratigueya.id
    }else{
        alert('No seleccionaste ninguna mascota')

    }
    
    extraerAtaques(mascotaJugador)

    seccionVerMapa.style.display = 'flex'

    mapa.width = 400
    mapa.height = 300

    mascotaJugadorObjeto = obtenerObjetoMascota(mascotaJugador)

    intervalo = setInterval(pintarCanvas , 50)
    
    window.addEventListener('keydown' , sePresionoUnaTecla)
    window.addEventListener('keyup' , detenerMovimiento)

    seleccionarMascotaEnemigo() 
}

function extraerAtaques(mascotaJugador) {
    let ataques
    for (let i = 0; i < mokepones.length; i++) {
        if (mascotaJugador === mokepones[i].nombre) {
            ataques = mokepones[i].ataques
        }
        
    }
    mostrarAtaques(ataques)
}

function mostrarAtaques(ataques) {
    ataques.forEach((ataque) =>{
        opcionAtaques = `
            <button id=${ataque.id} class="BAtaque">${ataque.nombre}</button>
        `

        contenedorAtaques.innerHTML += opcionAtaques
    })

    bontonPoderFuego = document.getElementById('boton-fuego')
    bontonPoderAgua = document.getElementById('boton-agua')
    bontonPoderTierra = document.getElementById('boton-tierra')
    botones = document.querySelectorAll('.BAtaque')
    
    // bontonPoderFuego.addEventListener('click' , poderFuego);

    // bontonPoderAgua.addEventListener('click' , poderAgua);

    // bontonPoderTierra.addEventListener('click' , poderTierra);
}

function secuenciaAtaque() {
    botones.forEach((boton) => {
        boton.addEventListener('click' , (e) => {
            if (e.target.innerText === '🔥') {
                ataqueJugador.push('FUEGO')
                console.log(ataqueJugador);
                boton.style.background = '#112f58'
                boton.disabled = true
            }else if(e.target.innerText === '💧'){
                ataqueJugador.push('AGUA')
                console.log(ataqueJugador);
                boton.style.background = '#112f58'
                boton.disabled = true
            }else{
                ataqueJugador.push('TIERRA')
                console.log(ataqueJugador);
                boton.style.background = '#112f58'
                boton.disabled = true
            }
            poderAleatorioEnemigo()
        })
    });
}

// ---------------------------------- SECCION DE SELECCION DE MASCOTAS ENEMIGO ------------------------- 
function seleccionarMascotaEnemigo(){
    let numeroAleatorio = aleaotrio(0, mokepones.length -1)

    spanMascotaEnemigo.innerHTML = mokepones[numeroAleatorio].nombre
    ataquesMokeponesEnemigo = mokepones[numeroAleatorio].ataques
    secuenciaAtaque()

}

// // --------------------------------- FUNCION PODER DE FUEGO -------------------------------
// function poderFuego() {
//     ataqueJugador = 'FUEGO'
//     poderAleatorioEnemigo()
// }

// // --------------------------------- FUNCION PODER DE AGUA -------------------------------
// function poderAgua() {
//     ataqueJugador = 'AGUA'
//     poderAleatorioEnemigo()
// }

// // --------------------------------- FUNCION PODER DE TIERRA -------------------------------
    
// ataqueJugador = 'TIERRA'
// function poderTierra() {
//     poderAleatorioEnemigo()
// }

// --------------------------------- FUNCION DE PODER ALEATORIO DEL ENEMIGO -------------------------------
function poderAleatorioEnemigo() {
    let poderAleatorio = aleaotrio(0, ataquesMokeponesEnemigo.length -1)

    if ( poderAleatorio == 0 || poderAleatorio == 1) {
        ataqueEnemigo.push('FUEGO')
    }else if ( poderAleatorio == 3 || poderAleatorio == 4) {
        ataqueEnemigo.push('AGUA') 
    }else{
        ataqueEnemigo.push('TIERRA')
    }
    console.log(ataqueEnemigo);
    
    iniciarPelea()
}

function iniciarPelea() {
    if (ataqueJugador.length === 5) {
        combate()
    }
}

function indexAmbosOponentes(jugador , enemigo){
    indexAtaqueJugador = ataqueJugador[jugador]
    indexAtaqueEnemigo = ataqueEnemigo[enemigo]
}
// --------------------------------- FUNCION PARA DEBATIR EL GANADOR-------------------------------
function combate() {
  
    for (let index = 0; index < ataqueJugador.length; index++) {
        if (ataqueJugador[index] === ataqueEnemigo[index]) {
            indexAmbosOponentes(index , index)
            crearParrafo('Empate')
        }else if (ataqueJugador[index] === 'FUEGO' && ataqueEnemigo[index] === 'TIERRA') {
            indexAmbosOponentes(index , index)
            crearParrafo('GANASTE')
            victoriasJugador++
            spanVidasJugador.innerHTML = victoriasJugador
        }else if (ataqueJugador[index] === 'AGUA' && ataqueEnemigo[index] === 'FUEGO') {
            indexAmbosOponentes(index , index)
            crearParrafo('GANASTE')
            victoriasJugador++
            spanVidasJugador.innerHTML = victoriasJugador
        }else if (ataqueJugador[index] === 'TIERRA' && ataqueEnemigo[index] === 'AGUAX') {
            indexAmbosOponentes(index , index)
            crearParrafo('GANASTE')
            victoriasJugador++
            spanVidasJugador.innerHTML = victoriasJugador
        }else{
            indexAmbosOponentes(index , index)
            crearParrafo('PERDISTE')
            victoriasEnemigo++
            spanVidasEnemigo.innerHTML = victoriasEnemigo
        }
        
    }
    


    revisarVidas()
}

// --------------------------------- FUNCION PODER REVISAR LAS VIDAS Y HACER VALIDACIONES -------------------------------
function revisarVidas() {

    if (victoriasJugador === victoriasEnemigo) {
        crearParrafoFinal("Esto fue un empate")
    }else if (victoriasJugador > victoriasEnemigo) {
        crearParrafoFinal("Felicitaciones ! ganaste")
    } else{
        crearParrafoFinal("ups lo siento perdiste")
    }
}

// --------------------------------- FUNCION PARA CREAR UN NUEVO PARRAFO EN HTML DESDE JS -------------------------------


function crearParrafo(resultado) {
    
    
    let nuevoAtaqueDelJugador = document.createElement('p')
    let nuevoAtaqueDelEnemigo = document.createElement('p')  

    sectionMensajes.innerHTML = resultado
    nuevoAtaqueDelJugador.innerHTML = indexAtaqueJugador
    nuevoAtaqueDelEnemigo.innerHTML = indexAtaqueEnemigo
    // createElement consiste en crear nuevo contenido desde js en html
    //let parrafo = document.createElement('p')
    //parrafo.innerHTML = 'Tu mascota ataco con ' + ataqueJugador + ' , la mascota del enemigo ataco con ' + ataqueEnemigo + ' - ' + resultado

    
    ataquesDelJugador.appendChild(nuevoAtaqueDelJugador)
    ataquesDelEnemigo.appendChild(nuevoAtaqueDelEnemigo)
}

// --------------------------------- FUNCION QUE CREA EL MENSAJE DEL GANADOR O DEL CAOS CONTRARIO DEL PERDEDOR -------------------------------

function crearParrafoFinal(resultadoFinal) {
        
    

    sectionMensajes.innerHTML = resultadoFinal

    seccionSeleccionReiniciar.style.display = 'block'

}

// --------------------------------- FUNCION PARA REINICIAR LA PAGINA -------------------------------
function reiniciarJuego() {
    // location.reload funciona para reiniciar la pagina
    location.reload()   
}

// --------------------------------- FUNCION PARA ARROJAR UN NUMEO ALEATORIO -------------------------------
function aleaotrio(max , min) {
    return Math.floor(Math.random() * (max - min + 1) + min)
}

function pintarCanvas() {
    mascotaJugadorObjeto.x = mascotaJugadorObjeto.x + mascotaJugadorObjeto.velocidadX
    mascotaJugadorObjeto.y = mascotaJugadorObjeto.y + mascotaJugadorObjeto.velocidadY
    lienzo.clearRect(0, 0, 325, 325)
    lienzo.drawImage(
        mapaBackground,
        0,
        0,
        mapa.width,
        mapa.height
    )
    mascotaJugadorObjeto.pintarMokepon()
    HipodogeEnemigo.pintarMokepon()
    CapipepoEnemigo.pintarMokepon()
    RatigueyaEnemigo.pintarMokepon()

    if (mascotaJugadorObjeto.velocidadX !== 0 || mascotaJugadorObjeto.velocidadY !== 0) {
        revisarColision(HipodogeEnemigo)
        revisarColision(CapipepoEnemigo)
        revisarColision(RatigueyaEnemigo)
    }
    // lienzo.drawImage(
    //     Hipodoge.mapaFoto,
    //     Hipodoge.x,
    //     Hipodoge.y,
    //     Hipodoge.ancho,
    //     Hipodoge.alto
    // )
    // lienzo.drawImage(
    //     Ratigueya.mapaFoto,
    //     Ratigueya.x,
    //     Ratigueya.y,
    //     Ratigueya.ancho,
    //     Ratigueya.alto
    // )
}
function moverArriba() {
    mascotaJugadorObjeto.velocidadY = -5
}

function moverIzquierda() {
    mascotaJugadorObjeto.velocidadX = -5
}

function moverAbajo() {
    mascotaJugadorObjeto.velocidadY = 5
}

function moverDerecha() {
    mascotaJugadorObjeto.velocidadX = 5    
}

function detenerMovimiento() {
    mascotaJugadorObjeto.velocidadX = 0
    mascotaJugadorObjeto.velocidadY = 0
}

function sePresionoUnaTecla(evento) {
    console.log(evento.key);
    switch (evento.key) {
        case 'ArrowUp':
            moverArriba()
            break
        case 'ArrowDown':
            moverAbajo()
            break
        case 'ArrowLeft':
            moverIzquierda()
            break
        case 'ArrowRight':
            moverDerecha()
            break
        default:
            break;
    }
    
}



function obtenerObjetoMascota() {
    for (let i = 0; i < mokepones.length; i++) {
        if (mascotaJugador === mokepones[i].nombre) {
            return mokepones[i]
        }
        
    }
}

function revisarColision(enemigo) {
    
    const arribaEnemigo = enemigo.y
    const abajoEnemigo = enemigo.y + enemigo.alto
    const derechaEnemigo = enemigo.x + enemigo.ancho
    const izquierdaEnemigo = enemigo.x

    const arribaMascota = mascotaJugadorObjeto.y
    const abajoMascota = mascotaJugadorObjeto.y + mascotaJugadorObjeto.alto
    const derechaMascota = mascotaJugadorObjeto.x + mascotaJugadorObjeto.ancho
    const izquierdaMascota = mascotaJugadorObjeto.x
    if(
        abajoMascota < arribaEnemigo ||
        arribaMascota > abajoEnemigo ||
        derechaMascota < izquierdaEnemigo ||
        izquierdaMascota > derechaEnemigo
    ){
        return
    }
    detenerMovimiento()
    clearInterval(intervalo)
     seccionSeleccionarAtaque.style.display = 'flex'
     seccionVerMapa.style.display = 'none'
     seleccionarMascotaEnemigo(enemigo)
    //alert("Hay colision con " + enemigo.nombre)
}
// function moverHipodoge() {
//     Hipodoge.x = Hipodoge.x + 5
//     pintarPersonaje()
// }
// function moverRatigueya() {
//     Ratigueya.x = Ratigueya .x + 5
//     pintarPersonaje()
// }

window.addEventListener('load' , cargarDocumento) 