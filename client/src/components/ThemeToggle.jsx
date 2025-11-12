export const ThemeToggle = ({ isDarkMode, onToggle }) => {
    return (
        <button
            className="theme-toggle"
            onClick={onToggle}
            aria-label="테마 변경"
        >
            {isDarkMode ? '☀️ Light' : '🌙 Dark'}
        </button>
    );
};