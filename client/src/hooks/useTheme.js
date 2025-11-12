import { useState, useEffect } from 'react';

export const useTheme = () => {
    const [isDarkMode, setIsDarkMode] = useState(() => {
        const saved = localStorage.getItem('darkMode');
        return saved !== null ? saved === 'true' : false;
    });

    useEffect(() => {
        document.body.className = isDarkMode ? 'dark-mode' : 'light-mode';
        localStorage.setItem('darkMode', isDarkMode);
        window.dispatchEvent(new Event('themechange'));
    }, [isDarkMode]);

    const toggleTheme = () => setIsDarkMode(prev => !prev);

    return { isDarkMode, toggleTheme };
};
