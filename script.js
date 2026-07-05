window.addEventListener("load", () => {

    document.body.style.opacity = "0";

    setTimeout(() => {
        document.body.style.transition = "opacity 1.5s ease";
        document.body.style.opacity = "1";
    }, 100);

    const video = document.querySelector("video");

    video.addEventListener("play", () => {
        document.querySelector(".quote").style.opacity = ".6";
    });

    video.addEventListener("pause", () => {
        document.querySelector(".quote").style.opacity = "1";
    });

});