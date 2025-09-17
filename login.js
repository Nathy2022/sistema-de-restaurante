// Centralizar a tela de login
function centerLogin() {
    const loginContainer = document.getElementById('loginContainer');
    if (loginContainer) {
        const windowHeight = window.innerHeight;
        const containerHeight = loginContainer.offsetHeight;
        
        const topPosition = Math.max(0, (windowHeight - containerHeight) / 2);
        
        loginContainer.style.position = 'absolute';
        loginContainer.style.top = `${topPosition}px`;
        loginContainer.style.left = '50%';
        loginContainer.style.transform = 'translateX(-50%)';
    }
}

// Função para redirecionar para index.html
function redirectToIndexPage() {
    window.location.href = 'index.html';
}

// Função para validar o formulário
function validateForm() {
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const usernameError = document.getElementById('usernameError');
    const passwordError = document.getElementById('passwordError');
    
    let isValid = true;
}

// Inicializar quando o documento estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    centerLogin();
    
    const loginBtn = document.querySelector('.btn-login');
    const closeBtn = document.getElementById('closeBtn');
    
    // Evento de clique no botão Entrar
    if (loginBtn) {
        loginBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            if (validateForm()) {
                // Adicionar feedback visual
                loginBtn.textContent = 'Redirecionando...';
                
                // Redirecionar após breve delay
                setTimeout(function() {
                    redirectToIndexPage();
                }, 500);
            }
        });
    }
    
    // Evento para o botão Fechar
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            document.getElementById('loginForm').reset();
            document.getElementById('usernameError').textContent = '';
            document.getElementById('passwordError').textContent = '';
        });
    }
    
    // Ajustar ao redimensionar a janela
    window.addEventListener('resize', centerLogin);
});