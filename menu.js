function createSparkle() {
    const s = document.createElement('div');
    s.innerHTML = '✨';
    s.className = 'sparkle';
    s.style.left = Math.random() * 100 + 'vw';
    s.style.animationDuration = (Math.random() * 3 + 3) + 's';
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 6000);
}
setInterval(createSparkle, 500); // 500ms makes it a nice gentle rain