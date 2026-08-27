const music = document.getElementById("music");
const startScreen = document.getElementById("startScreen");
const mainContent = document.getElementById("mainContent");


// MAIN START

function startLove() {

    music.volume = 0.5;

    music.play().catch(() => {
        console.log("Music autoplay blocked");
    });

    startScreen.classList.add("hide");

    setTimeout(() => {

        mainContent.style.display = "block";

        document.getElementById("poems").scrollIntoView({
            behavior: "smooth"
        });

    }, 700);

    createHearts();

}



// POEMS

function showPoems() {

    document.getElementById("poems").scrollIntoView({
        behavior: "smooth"
    });

}


// POEM BUTTON

function openPoem(button) {

    const card = button.closest(".poem-card");

    card.classList.add("opened");

    createBurst(card);

    button.innerHTML = "❤️ Yuragimdan...";

    setTimeout(() => {

        button.innerHTML = "💐 Bu yerga bos";

    }, 2500);

}


// NO BUTTON

const noButtons = document.querySelectorAll(".no-btn");

noButtons.forEach(button => {

    button.addEventListener("mouseenter", moveButton);

    button.addEventListener("mouseover", moveButton);

    button.addEventListener("click", moveButton);

});


function moveButton(event) {

    const button = event.currentTarget;

    const padding = 30;

    const maxX =
        window.innerWidth -
        button.offsetWidth -
        padding;

    const maxY =
        window.innerHeight -
        button.offsetHeight -
        padding;

    const x =
        Math.random() * maxX;

    const y =
        Math.random() * maxY;

    button.style.position = "fixed";

    button.style.left = `${x}px`;

    button.style.top = `${y}px`;

    button.style.zIndex = "9999";

}


// FLOATING HEARTS

function createHearts() {

    setInterval(() => {

        const heart = document.createElement("div");

        heart.className = "floating-heart";

        const symbols = [
            "❤️",
            "💗",
            "💖",
            "💕",
            "💞",
            "🌹",
            "✨",
            "💐"
        ];

        heart.innerHTML =
            symbols[
                Math.floor(
                    Math.random() * symbols.length
                )
            ];

        heart.style.left =
            Math.random() * 100 + "vw";

        heart.style.fontSize =
            Math.random() * 25 + 15 + "px";

        heart.style.animationDuration =
            Math.random() * 5 + 5 + "s";

        document.body.appendChild(heart);


        setTimeout(() => {

            heart.remove();

        }, 10000);

    }, 400);

}


// BURST EFFECT

function createBurst(element) {

    const rect =
        element.getBoundingClientRect();

    for (let i = 0; i < 15; i++) {

        const heart =
            document.createElement("div");

        heart.innerHTML = "❤️";

        heart.style.position = "fixed";

        heart.style.left =
            rect.left +
            rect.width / 2 +
            "px";

        heart.style.top =
            rect.top +
            rect.height / 2 +
            "px";

        heart.style.fontSize = "20px";

        heart.style.pointerEvents = "none";

        heart.style.zIndex = "9999";

        document.body.appendChild(heart);


        const angle =
            Math.random() * Math.PI * 2;

        const distance =
            80 + Math.random() * 150;

        const x =
            Math.cos(angle) * distance;

        const y =
            Math.sin(angle) * distance;


        heart.animate(
            [
                {
                    transform: "translate(-50%, -50%) scale(0)",
                    opacity: 1
                },
                {
                    transform:
                        `translate(
                            calc(-50% + ${x}px),
                            calc(-50% + ${y}px)
                        )
                        scale(1.5)`,

                    opacity: 0
                }
            ],
            {
                duration: 1000,

                easing: "cubic-bezier(.2,.8,.2,1)"
            }
        );


        setTimeout(() => {

            heart.remove();

        }, 1000);

    }

}


// CURSOR SPARKLE

document.addEventListener("mousemove", (event) => {

    if (Math.random() > 0.85) {

        const sparkle =
            document.createElement("div");

        sparkle.innerHTML = "✨";

        sparkle.style.position = "fixed";

        sparkle.style.left =
            event.clientX + "px";

        sparkle.style.top =
            event.clientY + "px";

        sparkle.style.pointerEvents =
            "none";

        sparkle.style.zIndex = "9999";

        document.body.appendChild(sparkle);


        sparkle.animate(
            [
                {
                    transform: "scale(0)",
                    opacity: 1
                },
                {
                    transform:
                        "translateY(-25px) scale(1)",
                    opacity: 0
                }
            ],
            {
                duration: 700
            }
        );


        setTimeout(() => {

            sparkle.remove();

        }, 700);

    }

});