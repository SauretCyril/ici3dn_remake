// Script pour la refonte d'Ici3Dn
document.addEventListener('DOMContentLoaded', () => {
    // Mettre à jour l'année du footer
    const yearSpan = document.getElementById('footer-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // Navigation mobile toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navList = document.querySelector('.nav-list');

    if (navToggle && navList) {
        navToggle.addEventListener('click', () => {
            navList.classList.toggle('open');
        });

        // Ferme la navigation lors du clic sur un lien (mobile)
        navList.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                navList.classList.remove('open');
            });
        });
    }
});