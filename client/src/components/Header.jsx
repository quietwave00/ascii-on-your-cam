import { ThemeToggle } from './ThemeToggle';

export const Header = ({ isDarkMode, onThemeToggle }) => {
    return (
        <div className="header">
            <ThemeToggle isDarkMode={isDarkMode} onToggle={onThemeToggle} />
            <a href="/">
                <pre
                    style={{
                        fontFamily: 'Courier New',
                        fontSize: 'clamp(5px, 1.5vw, 12px)',
                        lineHeight: '12px',
                        margin: 0,
                        overflowX: 'auto', 
                        whiteSpace: 'pre',
                        fontWeight: 'bolder'
                    }}
                >
{`  ___           _ _   _____        __   __                 _____                 
 / _ \\         (_|_) |  _  |       \\ \\ / /                /  __ \\                
/ /_\\ \\___  ___ _ _  | | | |_ __    \\ V /___  _   _ _ __  | /  \\/ __ _ _ __ ___  
|  _  / __|/ __| | | | | | | '_ \\    \\ // _ \\| | | | '__| | |    / _\` | '_ \` _ \\ 
| | | \\__ \\ (__| | | \\ \\_/ / | | |   | | (_) | |_| | |    | \\__/\\ (_| | | | | | |
\\_| |_/___/\\___|_|_|  \\___/|_| |_|   \\_/\\___/ \\__,_|_|     \\____/\\__,_|_| |_| |_|`}
                </pre>
            </a>
        </div>
    );
};