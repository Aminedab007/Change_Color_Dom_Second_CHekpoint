document.addEventListener('DOMContentLoaded', function() {
    const colorBox = document.getElementById('color-box');
    const bouton = document.getElementById('change-color-btn');

    function getRandomColor() {
        const lettres = '0123456789ABCDEF';
        let couleur = '#';
        for (let i = 0; i < 6; i++) {
            couleur += lettres.charAt(Math.floor(Math.random() * 16));
        }
        return couleur;
    }

    bouton.addEventListener('click', function() {
        const nouvelleCouleur = getRandomColor();
        colorBox.style.backgroundColor = nouvelleCouleur;
    });
});
