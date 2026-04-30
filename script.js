function destruirBotaoCapitulo() {
    const botao = document.querySelector('.ytp-chapter-container');
    if (botao) {
        botao.remove();
    }
}


destruirBotaoCapitulo();

const vigia = new MutationObserver(() => {
    destruirBotaoCapitulo();
});
vigia.observe(document.body, {
    childList: true,
    subtree: true
});