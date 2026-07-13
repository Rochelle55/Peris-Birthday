// ================================
// Birthday Website - Home Page
// script.js
// ================================

const envelope = document.getElementById("envelope");

// Prevent multiple clicks
let opened = false;

envelope.addEventListener("click", () => {

    if (opened) return;
    opened = true;

    // Add opening animation
    envelope.classList.add("open");

    // Optional: Small vibration on supported devices
    if (navigator.vibrate) {
        navigator.vibrate(100);
    }

    // Create confetti hearts
    createHearts();

    // Redirect after animation
    setTimeout(() => {
        window.location.href = "menu.html";
    }, 2500);

});

// ================================
// Floating Heart Burst
// ================================

function createHearts() {

    for (let i = 0; i < 25; i++) {

        const heart = document.createElement("div");

        heart.innerHTML = Math.random() > 0.5 ? "💖" : "❤️";

        heart.style.position = "fixed";
        heart.style.left = "50%";
        heart.style.top = "55%";
        heart.style.fontSize = `${20 + Math.random() * 25}px`;
        heart.style.pointerEvents = "none";
        heart.style.zIndex = "999";

        document.body.appendChild(heart);

        const x = (Math.random() - 0.5) * 700;
        const y = -Math.random() * 500 - 100;
        const rotate = Math.random() * 720;

        heart.animate(
            [
                {
                    transform: "translate(0px,0px) rotate(0deg)",
                    opacity: 1
                },
                {
                    transform: `translate(${x}px, ${y}px) rotate(${rotate}deg)`,
                    opacity: 0
                }
            ],
            {
                duration: 1800,
                easing: "ease-out"
            }
        );

        setTimeout(() => {
            heart.remove();
        }, 1800);

    }

}

// ================================
// Sparkle Generator
// ================================

setInterval(() => {

    const sparkle = document.createElement("div");

    sparkle.innerHTML = "✨";

    sparkle.style.position = "fixed";
    sparkle.style.left = Math.random() * window.innerWidth + "px";
    sparkle.style.top = Math.random() * window.innerHeight + "px";
    sparkle.style.fontSize = `${15 + Math.random() * 20}px`;
    sparkle.style.opacity = "0";
    sparkle.style.pointerEvents = "none";

    document.body.appendChild(sparkle);

    sparkle.animate(
        [
            {
                opacity: 0,
                transform: "scale(0.5)"
            },
            {
                opacity: 1,
                transform: "scale(1.3)"
            },
            {
                opacity: 0,
                transform: "scale(0.5)"
            }
        ],
        {
            duration: 1800
        }
    );

    setTimeout(() => {
        sparkle.remove();
    }, 1800);

}, 400);

// ================================
// Welcome Message
// ================================

window.addEventListener("load", () => {

    console.log("🎉 Happy Birthday Website Loaded!");

});