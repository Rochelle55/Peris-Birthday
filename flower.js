document.addEventListener("DOMContentLoaded", () => {
    const photos = document.querySelectorAll('.polaroid');

    photos.forEach(photo => {
        photo.addEventListener('mouseover', () => {
            photo.style.transform = 'scale(1.05)';
            photo.style.zIndex = '10';
        });

        photo.addEventListener('mouseout', () => {
            photo.style.transform = 'scale(1)';
            photo.style.zIndex = '1';
        });
    });
});