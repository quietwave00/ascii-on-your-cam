export const AsciiCanvas = ({ asciiArt, pixelSize = 1, color = '#0f0' }) => {
    if (!asciiArt) return null;

    return (
        <pre
            style={{
                fontSize: `${10 * pixelSize}px`,
                lineHeight: `${10 * pixelSize}px`,
                letterSpacing: `${1 * pixelSize}px`,
                fontFamily: 'monospace',
                whiteSpace: 'pre',
                overflow: 'auto',
                background: '#000',
                color,
                padding: '20px',
                borderRadius: '6px',
            }}
        >
            {asciiArt}
        </pre>
    );
};
