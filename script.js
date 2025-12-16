// 1. Funcionalidade de Animação ao Scroll (Igual ao do Advogado)
const elements = document.querySelectorAll('.animate-up');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
});
elements.forEach(el => observer.observe(el));

// 2. Funcionalidade "Estamos Abertos?"
function checarStatusLoja() {
    const statusEl = document.getElementById('status-loja');
    const agora = new Date();
    const hora = agora.getHours();
    
    // Configuração: Aberto das 18h às 23h
    const abre = 18;
    const fecha = 23;

    if (hora >= abre && hora < fecha) {
        statusEl.innerText = "Estamos Abertos • Peça Já";
        statusEl.classList.remove('status-closed');
        statusEl.classList.add('status-open');
    } else {
        statusEl.innerText = "Fechado Agora • Abre às 18h";
        statusEl.classList.remove('status-open');
        statusEl.classList.add('status-closed');
    }
}

// Roda a função assim que carrega
checarStatusLoja();