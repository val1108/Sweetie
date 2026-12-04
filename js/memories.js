const audio = document.getElementById("background-music");
const audioNotice = document.getElementById("audio-notice");
const nextButton = document.getElementById("next-button");
const memoryFrame = document.getElementById("memory-frame");
const photoNavigation = document.getElementById("photo-navigation");
const memoryPhoto = document.getElementById("memory-photo");
const photoPosition = document.getElementById("photo-position");
const photoError = document.getElementById("photo-error");
const frameTitle = document.getElementById("frame-title");
const photoLocation = document.getElementById("photo-location");
const photoCaption = document.getElementById("photo-caption");
const photoHappiness = document.getElementById("photo-happiness");
const photoDate = document.getElementById("photo-date");
const previousPhotoButton = document.getElementById("previous-photo");
const nextPhotoButton = document.getElementById("next-photo");
const photos = [
    {
        src: "./multimedia/PV1.JPG",
        alt: "Recuerdo PV1: Foto_novios",
        title: "IMAGE_01",
        location: "Parque Subachoque",
        caption: "Primer foto de novios.",
        happiness: "100%",
        date: "02-05-26"
    },
    {
        src: "./multimedia/PV2.jpg",
        alt: "Recuerdo PV2: Filbo",
        title: "IMAGE_02",
        location: "Bogota City",
        caption: "Primer salida.",
        happiness: "100%",
        date: "03-05-26"
    }
];
let pageActive = true;
let fadeFrame;
let fadeOutStarted = false;
let isStartingMusic = false;
let memoryFrameShown = false;
let currentPhoto = 0;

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
    if(!pageActive || isStartingMusic) return;
    isStartingMusic = true;

    audio.play().then(() => {
        isStartingMusic = false;
        fadeOutStarted = false;
        audioNotice.hidden = true;
        fadeVolume(1, 1800);
        showMemoryFrame();
        nextButton.classList.add("is-leaving");
        setTimeout(() => {
            nextButton.hidden = true;
        }, 600);
    }).catch(() => {
        isStartingMusic = false;
        if(audio.error) return;

        audioNotice.textContent = "No se pudo iniciar la música. Toca el icono para intentarlo de nuevo.";
        audioNotice.hidden = false;
    });
}

function showMemoryFrame() {
    if(memoryFrameShown) return;
    memoryFrameShown = true;
    memoryFrame.hidden = false;
    photoNavigation.hidden = false;
    requestAnimationFrame(() => {
        memoryFrame.classList.add("is-visible");
    });
}

function changePhoto(direction) {
    currentPhoto = (currentPhoto + direction + photos.length) % photos.length;
    const photo = photos[currentPhoto];
    memoryPhoto.src = photo.src;
    memoryPhoto.alt = photo.alt;
    photoPosition.textContent = `${String(currentPhoto + 1).padStart(2, "0")} / ${String(photos.length).padStart(2, "0")}`;
    frameTitle.textContent = photo.title;
    photoLocation.textContent = photo.location;
    photoCaption.textContent = photo.caption;
    photoHappiness.textContent = photo.happiness;
    photoDate.textContent = photo.date;
    photoError.hidden = true;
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

memoryPhoto.addEventListener("error", () => {
    photoError.textContent = "No se pudo cargar esta foto.";
    photoError.hidden = false;
});

memoryPhoto.addEventListener("load", () => {
    photoError.hidden = true;
});

previousPhotoButton.addEventListener("click", () => {
    changePhoto(-1);
});

nextPhotoButton.addEventListener("click", () => {
    changePhoto(1);
});

const message = document.querySelector(".memory-message");

message.addEventListener("animationend", (event) => {
    if(event.animationName !== "memoryMessage") return;
    message.hidden = true;
    nextButton.hidden = false;
}, { once: true });

nextButton.addEventListener("click", () => {
    startMusic();
});

window.addEventListener("pagehide", () => {
    pageActive = false;
    cancelAnimationFrame(fadeFrame);
});