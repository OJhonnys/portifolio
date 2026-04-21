// Dock Magnification Effect
const dockIcons = document.querySelectorAll('.app');

document.addEventListener('mousemove', (e) => {
    dockIcons.forEach(icon => {
        // Get the center of the icon
        const rect = icon.getBoundingClientRect();
        const iconCenter = rect.left + rect.width / 2;
        
        // Calculate distance between mouse and icon center
        const distance = Math.abs(e.clientX - iconCenter);
        
        // Set the scale based on distance (closer = bigger)
        // Adjust '100' to change how wide the "wave" effect is
        let scale = 1 + Math.max(0, (100 - distance) / 100);
        
        // Limit the maximum scale to 1.1x
        if (scale > 1.1) scale = 1.1;
        
        icon.style.transform = `scale(${scale}) translateY(-${(scale - 1) * 20}px)`;
    });
});

// Reset scale when mouse leaves the dock area
const dock = document.querySelector('.dock');
dock.addEventListener('mouseleave', () => {
    dockIcons.forEach(icon => {
        icon.style.transform = `scale(1) translateY(0)`;
    });
});