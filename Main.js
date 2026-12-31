// Canvas y contexto del Canvas
var canvas = document.getElementById("canvas");
var contexto = canvas.getContext("2d");
var anchoBase = canvas.width;
var altoBase = canvas.height;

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

// Mantener las coordenadas del juego al cambiar de tamaño o pantalla.
window.addEventListener("resize", resize);
resize();

function resize() {
    var escala = Math.min(window.innerWidth / anchoBase, window.innerHeight / altoBase);
    var densidad = window.devicePixelRatio || 1;
    var ancho = anchoBase * escala;
    var alto = altoBase * escala;

    canvas.style.width = ancho + "px";
    canvas.style.height = alto + "px";
    canvas.width = Math.max(1, Math.round(ancho * densidad));
    canvas.height = Math.max(1, Math.round(alto * densidad));

    // Redimensionar el canvas restablece el contexto y activa el suavizado.
    contexto.imageSmoothingEnabled = false;
    contexto.setTransform(canvas.width / anchoBase, 0, 0, canvas.height / altoBase, 0, 0);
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
