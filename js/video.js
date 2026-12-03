const screen = document.querySelector(".video-screen");
const message = document.querySelector(".intro-message");

message.addEventListener("animationend", (event) => {
    if (event.animationName !== "introMessage") return;

    screen.classList.add("is-fading");
    setTimeout(() => {
        window.location.href = "calendario.html";
    }, 1200);
}, { once: true });
