const themeToggle = document.getElementById('theme-toggle');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

function setTheme(theme) {
    if (theme === 'light') {
        document.documentElement.classList.add('light-theme');
        themeToggle.textContent = '🌙'; // ícone lua para alternar para dark mode
        themeToggle.setAttribute('aria-label', 'Ativar modo escuro');
    } else {
        document.documentElement.classList.remove('light-theme');
        themeToggle.textContent = '☀️'; // ícone sol para alternar para light mode
        themeToggle.setAttribute('aria-label', 'Ativar modo claro');
    }
    localStorage.setItem('theme', theme);
}

const savedTheme = localStorage.getItem('theme');
const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
setTheme(initialTheme);

themeToggle.addEventListener('click', () => {
    const current = document.documentElement.classList.contains('light-theme') ? 'light' : 'dark';
    setTheme(current === 'light' ? 'dark' : 'light');
});

// Ao clicar em qualquer perfil, salva perfil ativo e redireciona para o catálogo
const profiles = document.querySelectorAll('.profiles .profile');
profiles.forEach(profile => {
    profile.style.cursor = 'pointer';
    profile.addEventListener('click', () => {
        const img = profile.querySelector('img');
        const nome = profile.querySelector('p');

        if (img && nome) {
            localStorage.setItem('perfilAtivoNome', nome.textContent.trim());
            // Usa src completo ou relativo, como carregado na página
            localStorage.setItem('perfilAtivoImagem', img.src);
        }

        window.location.href = './catalogo/catalogo.html';
    });
});