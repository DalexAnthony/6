const envelope = document.querySelector('.envelope-wrapper');
const typingText = document.querySelector('.typing');

// al hacer clic, abre o cierra el sobre
envelope.addEventListener('click', () => {
    envelope.classList.toggle('flap');

    // si se abre el sobre, reinicia la animación de escritura
    if (envelope.classList.contains('flap')) {
        restartTyping();
    }
});

// función para reiniciar la animación de escritura
function restartTyping() {
    typingText.style.animation = 'none';
    void typingText.offsetWidth; // fuerza reflow para reiniciar
    typingText.style.animation = null;
    typingText.style.animation = 'typing 4s steps(40, end), blink 0.8s step-end infinite alternate';
}
