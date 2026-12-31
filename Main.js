// Canvas y contexto del Canvas
var canvas = document.getElementById("canvas");
var contexto = canvas.getContext("2d");
var escaladoMinimo = 1;

// Controles
var controles = {};

// Capas
var layer;
var gameLayer;
var menuLayer;


// Inicio capas y bucle del juego
function iniciarJuego() {
    menuLayer = new MenuLayer();
    layer = menuLayer;

    setInterval(loop, 1000 / 30);
}

function loop(){
    layer.actualizar();
    layer.procesarControles();
    layer.dibujar();
}

// Cambio de escalado
window.addEventListener('load', resize, false);

function resize() {
    var escaladoAncho = parseFloat(window.innerWidth / canvas.width);
    var escaladoAlto = parseFloat(window.innerHeight / canvas.height);

    escaladoMinimo = Math.min(escaladoAncho, escaladoAlto);

    canvas.width = canvas.width*escaladoMinimo;
    canvas.height = canvas.height*escaladoMinimo;

    contexto.scale(escaladoMinimo,escaladoMinimo);
}


async function precargarJuego() {
    var estado = document.createElement("div");
    estado.setAttribute("role", "status");
    estado.style.cssText = "position:fixed;inset:0;display:grid;place-content:center;background:#142b25;color:white;font:18px sans-serif;text-align:center";
    document.body.appendChild(estado);
    var progreso = document.createElement("span");
    estado.appendChild(progreso);
    var cargadas = 0;
    progreso.textContent = "Cargando… 0%";
    try {
        await Promise.all(rutasImagenes.map(async function(ruta) {
            await cargarImagen(ruta);
            cargadas++;
            progreso.textContent = "Cargando… " + Math.floor(100 * cargadas / rutasImagenes.length) + "%";
        }));
    } catch (error) {
        console.error(error);
        estado.textContent = error.message;
        var boton = document.createElement("button");
        boton.textContent = "Reintentar";
        boton.onclick = function() { window.location.reload(); };
        estado.appendChild(boton);
        return;
    }
    estado.remove();
    iniciarJuego();
}

precargarJuego();
