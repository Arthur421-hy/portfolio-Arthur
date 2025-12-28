const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.menu-links');

toggle.addEventListener('click', () => {
    menu.classList.toggle('active');
});

// fechar menu ao clicar em um link
menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        menu.classList.remove('active');
    });
});
