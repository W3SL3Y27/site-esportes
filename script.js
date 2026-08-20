const bola = document.getElementById("bola");
const cesta = document.querySelector(".cesta");
const placar = document.getElementById("placar");
const mensagem = document.getElementById("mensagem");

let pontos = 0;

let segurando = false;
let offsetX = 0;
let offsetY = 0;

// Posição inicial da bola
const inicio = {
    x: 40,
    y: 160
};

bola.style.left = inicio.x + "px";
bola.style.top = inicio.y + "px";

// Clicar na bola
bola.addEventListener("mousedown", (e)=>{
    segurando = true;

    offsetX = e.offsetX;
    offsetY = e.offsetY;

    bola.style.cursor = "grabbing";
});

// Mover
document.addEventListener("mousemove",(e)=>{

    if(!segurando) return;

    const quadra = document.querySelector(".quadra");
    const rect = quadra.getBoundingClientRect();

    let x = e.clientX - rect.left - offsetX;
    let y = e.clientY - rect.top - offsetY;

    bola.style.left = x + "px";
    bola.style.top = y + "px";

});

// Soltar
document.addEventListener("mouseup",()=>{

    if(!segurando) return;

    segurando = false;
    bola.style.cursor = "grab";

    verificarCesta();

    setTimeout(()=>{
        bola.style.left = inicio.x + "px";
        bola.style.top = inicio.y + "px";
    },600);

});

function verificarCesta(){

    const bolaRect = bola.getBoundingClientRect();
    const cestaRect = cesta.getBoundingClientRect();

    const centroBolaX = bolaRect.left + bolaRect.width/2;
    const centroBolaY = bolaRect.top + bolaRect.height/2;

    if(
        centroBolaX > cestaRect.left &&
        centroBolaX < cestaRect.right &&
        centroBolaY > cestaRect.top &&
        centroBolaY < cestaRect.bottom
    ){
        pontos += 2;
        placar.textContent = pontos;
        mensagem.textContent = "🏀 Cesta!";
    }else{
        mensagem.textContent = "❌ Errou!";
    }

}