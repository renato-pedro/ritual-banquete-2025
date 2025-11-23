document.addEventListener('DOMContentLoaded', () => {
    const toggleButton = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement; // A tag <html>
    const themeKey = 'site-theme';
    const darkTheme = 'dark';
    const lightTheme = 'light';
    
    // 1. Função para aplicar o tema e atualizar o texto do botão
    function applyTheme(theme) {
        if (theme === darkTheme) {
            htmlElement.setAttribute('data-theme', darkTheme);
            toggleButton.textContent = 'Tema Claro';
        } else {
            htmlElement.removeAttribute('data-theme');
            toggleButton.textContent = 'Tema Escuro';
        }
        localStorage.setItem(themeKey, theme);
    }
    
    // 2. Tenta carregar o tema salvo ou usa a preferência do sistema
    const savedTheme = localStorage.getItem(themeKey);
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme) {
        applyTheme(savedTheme);
    } else if (prefersDark) {
        applyTheme(darkTheme);
    } else {
        applyTheme(lightTheme); // Define o tema padrão (light)
    }

    // 3. Listener de clique no botão
    toggleButton.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === darkTheme ? lightTheme : darkTheme;
        applyTheme(newTheme);
    });
});