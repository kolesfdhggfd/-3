document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.getElementById('theme-toggle');

    // Начальная тема: ночь
    document.body.classList.remove('light-theme');
    toggleBtn.textContent = '🌞';

    toggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');

        // Меняем значок на кнопке
        toggleBtn.textContent = document.body.classList.contains('light-theme') ? '🌙' : '🌞';
    });
});
