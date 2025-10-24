function showScreen(screenId) {
    document.querySelectorAll('.app-screen').forEach(screen => {
        screen.classList.add('hidden');
    });
    document.getElementById(screenId).classList.remove('hidden');

    // Reset feedback na tela de reporte
    if (screenId === 'screen-report') {
        document.getElementById('photo-feedback').classList.add('hidden');
        document.getElementById('loader').classList.add('hidden');
        document.getElementById('ml-result').classList.add('hidden');
        document.getElementById('btn-submit-report').classList.add('hidden');
    }
}

function selectProfile(profile) {
    console.log("Perfil selecionado:", profile);
    // Em um app real, isso salvaria a preferência do usuário.
    showScreen('screen-map');
}

function findRoute() {
    console.log("Buscando rota...");
    // Simula a busca de rota
    showScreen('screen-route');
    // Mostra o botão de ativar guia após um pequeno delay para simular carregamento
    setTimeout(() => {
        document.getElementById('btn-activate-guide').classList.remove('hidden');
    }, 1000);
}

function simulatePhoto() {
    const photoFeedback = document.getElementById('photo-feedback');
    const loader = document.getElementById('loader');
    const mlResult = document.getElementById('ml-result');
    const submitButton = document.getElementById('btn-submit-report');

    photoFeedback.classList.remove('hidden');
    loader.classList.remove('hidden');
    mlResult.classList.add('hidden');
    submitButton.classList.add('hidden');

    setTimeout(() => {
        loader.classList.add('hidden');
        mlResult.textContent = "Obstáculo de escada detectado com 98% de certeza.";
        mlResult.classList.remove('hidden');
        submitButton.classList.remove('hidden');
    }, 2000); // Simula 2 segundos de processamento da IA
}

function submitReport() {
    alert("Reporte enviado com sucesso! Obrigado por sua contribuição.");
    showScreen('screen-map');
}

// Inicializa mostrando a tela de perfil
document.addEventListener('DOMContentLoaded', () => {
    showScreen('screen-profile');
});