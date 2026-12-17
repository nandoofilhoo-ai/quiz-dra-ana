/**
 * Alterna o fundo do quiz entre vinho (padrão) e claro.
 * Carregado no <head> para aplicar a escolha salva antes da primeira pintura.
 */
(() => {
    const STORAGE_KEY = 'quiz_surface';
    const SURFACES = ['wine', 'light'];
    const root = document.documentElement;

    function readSaved() {
        try {
            const saved = window.localStorage.getItem(STORAGE_KEY);
            return SURFACES.includes(saved) ? saved : null;
        } catch (_) {
            return null;
        }
    }

    function apply(surface) {
        const value = SURFACES.includes(surface) ? surface : 'wine';
        root.dataset.quizSurface = value;
        document.querySelectorAll('.surface-toggle [data-surface]').forEach(button => {
            button.setAttribute('aria-pressed', String(button.dataset.surface === value));
        });
        return value;
    }

    function choose(surface) {
        const value = apply(surface);
        try { window.localStorage.setItem(STORAGE_KEY, value); } catch (_) { /* navegação privada */ }
    }

    apply(readSaved() || root.dataset.quizSurface || 'wine');

    document.addEventListener('DOMContentLoaded', () => {
        apply(root.dataset.quizSurface);
        document.querySelectorAll('.surface-toggle [data-surface]').forEach(button => {
            button.addEventListener('click', () => choose(button.dataset.surface));
        });
    });
})();
