const themeToggle = document.getElementById('themeToggle');
const getStoredTheme = () => localStorage.getItem('theme');
const getSystemTheme = () => window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

const setTheme = (theme) => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
    const label = theme === 'dark' ? 'Alternar para modo claro' : 'Alternar para modo escuro';
    themeToggle?.setAttribute('aria-label', label);
    themeToggle?.setAttribute('aria-pressed', theme === 'dark');
};

const currentTheme = getStoredTheme() || getSystemTheme();
setTheme(currentTheme);

themeToggle?.addEventListener('click', () => {
    const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
});
