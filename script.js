document.addEventListener('DOMContentLoaded', function() {
    const botao = document.getElementById('botao-revelar');
    const foto = document.getElementById('foto-surpresa');

    botao.addEventListener('click', function() {
        foto.classList.remove('escondido');
        botao.style.display = 'none';
    });
});
