
document.querySelectorAll('nav ul li a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        document.querySelector(targetId).scrollIntoView({
            behavior: 'smooth'
        });

        document.querySelectorAll('nav ul li a').forEach(a => a.classList.remove('active'));
        this.classList.add('active');
    });
});

const scrollUp = document.querySelector('.scroll-up');
if(scrollUp) {
    scrollUp.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

const floatingElements = document.querySelectorAll('.floating');
floatingElements.forEach((el, index) => {
    el.style.animationDelay = `${index * 0.5}s`;
});