//globales
let ataqueJugador;
let ataqueEnemigo;

function iniciarJuego() {
    let botonMascotaJugador = document.getElementById('boton-mascota')
    botonMascotaJugador.addEventListener('click', seleccionarMascotaJugador)

    let botonFuego = document.getElementById('boton-fuego')
    botonFuego.addEventListener('click', ataqueFuego)
    let botonAgua = document.getElementById('boton-agua')
    botonAgua.addEventListener('click', ataqueAgua)
    let botonTierra = document.getElementById('boton-tierra')
    botonTierra.addEventListener('click', ataqueTierra)
}




//FUNCIONES
function aleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min)
}

function seleccionarMascotaJugador(){
        let hipodoge=document.getElementById("hipodoge")
        let ratigueya=document.getElementById("ratigueya")
        let capipepo=document.getElementById("capipepo")
        let spanMascotaJugados=document.getElementById("mascota-jugador")
        let mascotaJugador=""
       
        
        if (hipodoge.checked){
            mascotaJugador=hipodoge.id
        }else if(ratigueya.checked){
            mascotaJugador=ratigueya.id
        }else if (capipepo.checked){
            mascotaJugador=capipepo.id
        }else{
            alert ("SELECCIONA UN MOKEPON PRIMERO")
        }  
        
        spanMascotaJugados.innerHTML=mascotaJugador;
        
        seleccionarMascotaEnemigo()

    }
function seleccionarMascotaEnemigo(){
            let spanMascotaEnemigo=document.getElementById("mascota-enemigo")
            let resultadoAleatorio=aleatorio(1,3)
            let mokeponEnemigo=""
            if(resultadoAleatorio==1){
                mokeponEnemigo="hipodoge"
            }else if(resultadoAleatorio==2){
                mokeponEnemigo="ratiguya"
            }else if(resultadoAleatorio==3){
                mokeponEnemigo='capipepo'
            }else {
                alert ("Error en la eleccion aleatoria del Mokepon")
            }
            
            spanMascotaEnemigo.innerHTML=mokeponEnemigo;
        }

//ATAQUES
function ataqueFuego() {
    alert('ataque fuego');
    ataqueJugador='fuego';
    seleccionAtaqueEnemigo();
}
function ataqueTierra() {
    alert('ataque tierra');
    ataqueJugador='tierra';
    seleccionAtaqueEnemigo();
}
function ataqueAgua() {
    alert('ataque agua')
    ataqueJugador='agua'
    seleccionAtaqueEnemigo();
    
}
function seleccionAtaqueEnemigo(){
    let ataqueAleatorio=aleatorio(1,3)
    if(ataqueAleatorio==1){
        ataqueEnemigo="agua"       
    } else if(ataqueAleatorio==2){
        ataqueEnemigo="fuego"
    } else if(ataqueAleatorio==3){
        ataqueEnemigo="tierra"
    }else{
        alert("Error en el ataque del enemigo")
    }
    alert(ataqueEnemigo)
    crearMensaje()
}

function crearMensaje() {
    let parrafo = document.createElement('p')
    parrafo.innerHTML='TU MASCOTA ATACO CON '+ataqueJugador+',EL ENEMIGO ATACO CON EL ATAQUE '+ataqueEnemigo+'. PENDIENTE'
    let contenorMensaje=document.getElementById('mensajes')
    contenorMensaje.appendChild(parrafo)
}


//function combate(ataquePJ,ataqueEnemigo) { 
//}

window.addEventListener('load',iniciarJuego)