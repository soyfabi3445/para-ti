alert("JavaScript conectado");

const boton = document.getElementById("abrir");
const inicio = document.getElementById("inicio");
const principal = document.getElementById("principal");
const tarjetaCarta = document.getElementById("tarjeta-carta");
const modalCarta = document.getElementById("modal-carta");
const cerrarCarta = document.getElementById("cerrarCarta");
const tarjetaPromesas = document.getElementById("tarjeta-promesas");
const modalPromesas = document.getElementById("modal-promesas");
const listaPromesas = document.getElementById("lista-promesas");
const cerrarPromesas = document.getElementById("cerrarPromesas");

const tarjetaVideo = document.getElementById("tarjeta-video");
const modalVideo = document.getElementById("modal-video");
const textoVideo = document.getElementById("texto-video");
const contadorVideo = document.getElementById("contador-video");
const video = document.getElementById("videoSorpresa");
const mensajeFinal = document.getElementById("mensaje-final");
const cerrarVideo = document.getElementById("cerrarVideo");

boton.addEventListener("click", function () {

    reproducirMusica();
    const intervaloCorazones = setInterval(crearCorazon, 400);

    inicio.classList.add("ocultar");

    setTimeout(() => {

        inicio.style.display = "none";
        principal.style.display = "flex";

    }, 800);

});
const musica = document.getElementById("musica");
const canciones = [
    "music/cancion1.mp3",
    "music/cancion2.mp3",
    "music/cancion3.mp3"
    
];
let indiceCancion = 0;
function reproducirMusica() {

    musica.src = canciones[indiceCancion];

    musica.play();

}
musica.addEventListener("ended", function () {

    indiceCancion++;

    if (indiceCancion >= canciones.length) {

        indiceCancion = 0;

    }

    reproducirMusica();
    

});
function crearCorazon(){

    const corazon = document.createElement("div");

    corazon.classList.add("corazon");

    const corazones = ["❤️","💖","💕","💗","💓",];

    corazon.innerHTML = corazones[Math.floor(Math.random() * corazones.length)];

    corazon.style.left = Math.random() * 100 + "vw";

    corazon.style.fontSize = (20 + Math.random() * 25) + "px";
    corazon.style.animationDuration = (4 + Math.random() * 4) + "s";

    document.body.appendChild(corazon);

    setTimeout(() => {

        corazon.remove();

    },6000);

}

const fechaNovios = new Date("2026-06-20T15:46:00");

function actualizarContador() {

    const ahora = new Date();

    let diferencia = ahora - fechaNovios;

    if (diferencia < 0) return;

    // Meses completos
    let meses = (ahora.getFullYear() - fechaNovios.getFullYear()) * 12;
    meses += ahora.getMonth() - fechaNovios.getMonth();

    let fechaMes = new Date(fechaNovios);
    fechaMes.setMonth(fechaNovios.getMonth() + meses);

    if (ahora < fechaMes) {
        meses--;
        fechaMes = new Date(fechaNovios);
        fechaMes.setMonth(fechaNovios.getMonth() + meses);
    }

    // Diferencia desde el último mes cumplido
    diferencia = ahora - fechaMes;

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));

    diferencia %= (1000 * 60 * 60 * 24);

    const horas = Math.floor(diferencia / (1000 * 60 * 60));

    diferencia %= (1000 * 60 * 60);

    const minutos = Math.floor(diferencia / (1000 * 60));

    diferencia %= (1000 * 60);

    const segundos = Math.floor(diferencia / 1000);

    document.getElementById("meses").textContent = meses;
    document.getElementById("dias").textContent = dias;
    document.getElementById("horas").textContent = horas;
    document.getElementById("minutos").textContent = minutos;
    document.getElementById("segundos").textContent = segundos;
}
actualizarContador();

setInterval(actualizarContador,1000);

tarjetaCarta.addEventListener("click", function(){

    modalCarta.style.display = "flex";

    escribirCarta();

});


cerrarCarta.addEventListener("click", function(){

    modalCarta.style.display = "none";

});
const mensaje = `Hola, mi amor ❤️

Hoy, por el Día de las Novias, quería darte algo diferente.

No compré este regalo en una tienda.

Lo hice con mis propias manos, porque quería regalarte algo único, algo que saliera de mi corazón.

Cada línea de código la escribí pensando en ti, imaginando tu sonrisa al verlo.

Quiero que sepas que, para mí, eres la mejor novia del mundo. ❤️

Me haces sentir cosas que nadie más ha logrado hacerme sentir: un amor puro, sincero y lleno de paz.

Gracias por llegar a mi vida, por apoyarme, por hacerme tan feliz y por ser esa persona tan especial que amo con todo mi corazón.

Te amo muchísimo, hoy, mañana y siempre. ❤️
`;
let posicion = 0;
const promesas = [
    "🤍 Prometo escucharte.",
    "🌹 Prometo hacerte sonreír incluso en los días difíciles.",
    "🥰 Prometo respetarte y apoyarte en todo momento.",
    "🤝 Prometo caminar contigo en cada etapa de nuestra vida.",
    "✨ Prometo seguir mejorando cada día para ser la mejor versión de mí para ti.",
    "❤️ Prometo amarte con un amor puro, sincero y fiel."
];

function escribirCarta(){

    const texto = document.getElementById("texto-carta");

    texto.innerHTML = "";

    posicion = 0;
    
    const cursor = document.getElementById("cursor");

    cursor.style.display = "inline";
    
    const intervalo = setInterval(() => {

        texto.innerHTML += mensaje.charAt(posicion);

        posicion++;

       if(posicion >= mensaje.length){

    clearInterval(intervalo);

    cursor.style.display = "none";
   
}

    },40);

}
function mostrarPromesas(){

    listaPromesas.innerHTML = "";

    modalPromesas.style.display = "flex";

    promesas.forEach((promesa, index)=>{

        setTimeout(()=>{

            const p = document.createElement("p");

            p.classList.add("promesa");

            p.textContent = promesa;

            listaPromesas.appendChild(p);

        }, index * 1200);

    });

}
tarjetaPromesas.addEventListener("click", mostrarPromesas);

cerrarPromesas.addEventListener("click", function(){

    modalPromesas.style.display = "none";

});
function abrirVideo(){

    modalVideo.style.display="flex";

    textoVideo.style.display="block";
    contadorVideo.style.display="block";

    video.style.display="none";
    mensajeFinal.style.display="none";

    let numeros=["3","2","1","GOOOO ❤️"];

    let i=0;

    contadorVideo.textContent="";

    const intervalo=setInterval(()=>{

        contadorVideo.textContent=numeros[i];

        i++;

        if(i>=numeros.length){

            clearInterval(intervalo);

            textoVideo.style.display="none";
            contadorVideo.style.display="none";

           video.style.display = "block";

                // Baja la música al 15%
                musica.volume = 0.05;

                video.play();
        }

    },1000);

}
tarjetaVideo.addEventListener("click",abrirVideo);

video.addEventListener("ended",()=>{

    // Vuelve la música al volumen normal
    musica.volume = 1;

    video.style.display = "none";

    mensajeFinal.style.display = "block";

});

cerrarVideo.addEventListener("click",()=>{

    modalVideo.style.display = "none";

    video.pause();
    video.currentTime = 0;

    // Restaurar volumen
    musica.volume = 1;

});