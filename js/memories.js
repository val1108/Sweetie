const audio = document.getElementById("background-music");
const audioNotice = document.getElementById("audio-notice");
const nextButton = document.getElementById("next-button");
let pageActive = true;
let fadeFrame;
let fadeOutStarted = false;

audio.volume = 0;

function fadeVolume(target, duration, onComplete) {
    cancelAnimationFrame(fadeFrame);

    const startVolume = audio.volume;
    let startTime;

    function updateVolume(time) {
        if(!pageActive) return;
        if(startTime === undefined) startTime = time;

        const progress = Math.min((time - startTime) / duration, 1);
        audio.volume = startVolume + (target - startVolume) * progress;

        if(progress < 1) {
            fadeFrame = requestAnimationFrame(updateVolume);
        }else if(onComplete) {
            onComplete();
        }
    }

    fadeFrame = requestAnimationFrame(updateVolume);
}

function startMusic() {
    if(!pageActive) return;

    audio.play().then(() => {
        fadeOutStarted = false;
        audioNotice.hidden = true;
        fadeVolume(1, 1800);
    }).catch(() => {
        if(audio.error) return;

        audioNotice.textContent = "No se pudo iniciar la música. Toca el icono para intentarlo de nuevo.";
        audioNotice.hidden = false;
    });
}

audio.addEventListener("timeupdate", () => {
    const remaining = audio.duration - audio.currentTime;

    if(!fadeOutStarted && Number.isFinite(remaining) && remaining > 0 && remaining <= 1.4) {
        fadeOutStarted = true;
        fadeVolume(0, remaining * 1000);
    }
});

audio.addEventListener("ended", () => {
    if(!pageActive) return;

    fadeVolume(0, 1400, () => {
        if(!pageActive) return;
        audio.currentTime = 0;
        startMusic();
    });
});

audio.addEventListener("error", () => {
    audioNotice.textContent = "Agrega tu canción como multimedia/memories.mp3 para reproducirla aquí.";
    audioNotice.hidden = false;
});

const message = document.querySelector(".memory-message");

message.addEventListener("animationend", (event) => {
    if(event.animationName !== "memoryMessage") return;
    message.hidden = true;
    nextButton.hidden = false;
}, { once: true });

nextButton.addEventListener("click", () => {
    nextButton.classList.add("is-leaving");
    startMusic();
    setTimeout(() => {
        nextButton.hidden = true;
    }, 600);
}, { once: true });

window.addEventListener("pagehide", () => {
    pageActive = false;
    cancelAnimationFrame(fadeFrame);
});