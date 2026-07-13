document.addEventListener("DOMContentLoaded", () => {
    const element = document.getElementById("typewriter");
    const fullText = element.innerText;
    element.innerText = "";
    let i = 0;
    
    function type() {
        if (i < fullText.length) {
            element.innerHTML += fullText.charAt(i);
            i++;
            setTimeout(type, 45); // Adjusted speed for better readability
        }
    }
    type();
});