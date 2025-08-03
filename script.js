// Animate equalizer bars
document.addEventListener('DOMContentLoaded', () => {
    const bars = document.querySelectorAll('.bar');
    
    function animateBars() {
        bars.forEach(bar => {
            const height = Math.random() * 50 + 10;
            bar.style.height = `${height}px`;
            bar.style.transition = 'height 0.2s ease';
        });
    }

    // Start animation
    setInterval(animateBars, 200);
}); 