const toggleBtn = document.getElementById('menu-toggle');
const navBar = document.getElementById('nav-bar-container');

    toggleBtn.addEventListener('click', () => {
        navBar.classList.toggle('active');
    });