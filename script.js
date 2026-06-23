// Jab user scroll kare to navbar thodi choti aur dark ho jaye
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.padding = '12px 10%';
        navbar.style.backgroundColor = '#111115';
    } else {
        navbar.style.padding = '20px 10%';
        navbar.style.backgroundColor = '#1e1e24';
    }
});