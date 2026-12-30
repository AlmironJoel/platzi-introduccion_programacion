//globales
let ataqueJugador;
let ataqueEnemigo;
let vidaEnemigo = 3;
let vidaJugador= 3;

function iniciarJuego() {
    let seccionSeleccionarAtaque=document.getElementById("seleccionar-ataque")
    seccionSeleccionarAtaque.style.display = "none";

    let seccionReinicio=document.getElementById('reiniciar');
        seccionReinicio.style.display='none';

    let botonMascotaJugador = document.getElementById('boton-mascota')
    botonMascotaJugador.addEventListener('click', seleccionarMascotaJugador)
    
        let botonFuego = document.getElementById('boton-fuego')
        botonFuego.addEventListener('click', ataqueFuego)
        let botonAgua = document.getElementById('boton-agua')
        botonAgua.addEventListener('click', ataqueAgua)
        let botonTierra = document.getElementById('boton-tierra')
        botonTierra.addEventListener('click', ataqueTierra)

        let spanReset=document.getElementById("boton-reiniciar")
        spanReset.addEventListener("click",resetearJuego)
}



//FUNCIONES
function aleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min)
}

function seleccionarMascotaJugador(){
let seccionSeleccionarAtaque=document.getElementById("seleccionar-ataque")
    seccionSeleccionarAtaque.style.display = 'flex';

let seccionSeleccionarMascota=document.getElementById("seccion-mascota");
    seccionSeleccionarMascota.style.display='none';
    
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
            resetearJuego()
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
   
    ataqueJugador='fuego';
    seleccionAtaqueEnemigo();
}
function ataqueTierra() {

    ataqueJugador='tierra';
    seleccionAtaqueEnemigo();
}
function ataqueAgua() {
   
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

    combate();
}

//Mensajes
function crearMensaje(resultado) {
    let divResultado = document.getElementById("resultado")
    let divAtaqueJugador = document.getElementById("ataque-del-jugador")
    let divAtaqueEnemigo= document.getElementById("ataque-del-enemigo")


    let ataqueDelJugador=document.createElement("p")
    let ataqueDelEnemigo=document.createElement("p")

    divResultado.innerHTML=resultado;
    ataqueDelJugador.innerHTML=ataqueJugador;
    ataqueDelEnemigo.innerHTML=ataqueEnemigo;


    divAtaqueJugador.appendChild(ataqueDelJugador)
    divAtaqueEnemigo.appendChild(ataqueDelEnemigo)


}

function crearMensajeFinal(mensajesFinal){
    let parrafo = document.createElement('p')
    parrafo.innerHTML=mensajesFinal
    
    let contenorMensaje=document.getElementById('mensajes')
    contenorMensaje.appendChild(parrafo)
    
    //desactiva botones
    let botonFuego = document.getElementById('boton-fuego')
        botonFuego.disabled=true;
        let botonAgua = document.getElementById('boton-agua')
        botonAgua.disabled=true;
        let botonTierra = document.getElementById('boton-tierra')
        botonTierra.disabled=true;
    //re aparece el boton reinicio
    let seccionReinicio=document.getElementById('reiniciar');
        seccionReinicio.style.display='block';
}

//Combate
function combate() { 
    let spanVidasJugador=document.getElementById("vidas-jugador")
    spanVidasJugador.innerHTML=vidaJugador;

    let spanVidasEnemigo=document.getElementById("vidas-enemigo")
    

    let resultado='';
    if(ataqueJugador==ataqueEnemigo){
        resultado='EMPATE!!!'
    }else if(ataqueJugador=='agua'&&ataqueEnemigo=='fuego'){
        resultado='Ganaste!!!'
        vidaEnemigo--;
        spanVidasEnemigo.innerHTML=vidaEnemigo;
    }else if(ataqueJugador=='fuego'&&ataqueEnemigo=='tierra'){
        resultado='Ganaste!!!';
        vidaEnemigo--;
        spanVidasEnemigo.innerHTML=vidaEnemigo;
    }else if(ataqueJugador=='tierra'&ataqueEnemigo=='agua'){
        resultado='Ganaste!!!'
        vidaEnemigo--;
        spanVidasEnemigo.innerHTML=vidaEnemigo;
    } else{
        resultado='PERDISTE!!!'
        vidaJugador--;
        spanVidasJugador.innerHTML=vidaJugador;
    }
    crearMensaje(resultado);
    revisarVidas();
}

function revisarVidas() {
    if(vidaJugador==0){
        crearMensajeFinal('Perdiste, tu mascoco llego a 0!')
    }else if (vidaEnemigo==0){
        crearMensajeFinal('BIEN GANASTE!')
    }
}

function resetearJuego(){
    return location.reload();
}


window.addEventListener('load',iniciarJuego)