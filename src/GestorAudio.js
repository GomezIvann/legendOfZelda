var soundtrack = {
    intro : "res/intro.mp3",
    overworld : "res/overworld.mp3",
    trifuerza_obtenida: "res/trifuerza-obtenida.mp3"
};

var musicaAmbiente = null;

var efectos = {
    ataque : "",
};

var intentoMusica = 0;

function cancelarReintento() {
    window.removeEventListener("keydown", intentarReproduccion);
    window.removeEventListener("click", intentarReproduccion);
    window.removeEventListener("touchend", intentarReproduccion);
}

async function intentarReproduccion() {
    cancelarReintento();
    var intento = ++intentoMusica;
    try {
        await musicaAmbiente.play();
    } catch (error) {
        // La pista puede haber cambiado mientras play() estaba pendiente.
        if (intento !== intentoMusica) return;
        if (error.name === "NotAllowedError") {
            window.addEventListener("keydown", intentarReproduccion);
            window.addEventListener("click", intentarReproduccion);
            window.addEventListener("touchend", intentarReproduccion);
        } else {
            console.error("No se pudo reproducir la música", error);
        }
    }
}

function reproducirMusica(srcSoundtrack, loop) {
    // Conserva el reproductor autorizado al cambiar de pantalla.
    if (!musicaAmbiente) musicaAmbiente = new Audio();
    musicaAmbiente.src = srcSoundtrack;
    musicaAmbiente.loop = loop;
    intentarReproduccion();
}

function pararMusica() {
    intentoMusica++;
    cancelarReintento();
    if (!musicaAmbiente) return;
    musicaAmbiente.pause();
    musicaAmbiente.currentTime = 0;
}

async function reproducirEfecto(srcEfecto) {
    try {
        await new Audio(srcEfecto).play();
    } catch (error) {
        if (error.name !== "NotAllowedError") console.error(error);
    }
}
