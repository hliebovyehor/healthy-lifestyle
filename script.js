// Плавний скрол до розділів
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        if (this.getAttribute('href').startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Маленьке пасхальне яйце або привітання в консолі
console.log("Сайт про здоровий спосіб життя успішно завантажено!");