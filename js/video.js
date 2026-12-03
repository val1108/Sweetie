const video = document.getElementById("intro-video");
const screen = document.querySelector(".video-screen");
let isTransitioning = false;

video.volume = 1;

video.play().catch(() => {
    document.body.addEventListener("pointerdown", () => {
        video.play();
    }, { once: true });
});

video.addEventListener("ended", () => {
    if (isTransitioning) return;

    isTransitioning = true;
    screen.classList.add("is-fading");

    setTimeout(() => {
        window.location.href = "calendario.html";
    }, 1200);
});
