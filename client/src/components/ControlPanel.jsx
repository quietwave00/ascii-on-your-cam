export const ControlPanel = ({ settings, onChange }) => {
    const handleChange = (key, value) => {
        onChange({ ...settings, [key]: value });
    };

    return (
        <div className="control-panel">
            <h3>Options</h3>

            <div className="control-group">
                <label>
                    width: {settings.width}px
                    <input
                        type="range"
                        min="40"
                        max="200"
                        step="10"
                        value={settings.width}
                        onChange={(e) => handleChange('width', Number(e.target.value))}
                    />
                </label>
            </div>

            <div className="control-group">
                <label>
                    brightness: {settings.brightness}
                    <input
                        type="range"
                        min="-50"
                        max="50"
                        step="1"
                        value={settings.brightness}
                        onChange={(e) => handleChange('brightness', Number(e.target.value))}
                    />
                </label>
            </div>

            <div className="control-group">
                <label>
                    contrast: {settings.contrast}
                    <input
                        type="range"
                        min="-50"
                        max="50"
                        step="1"
                        value={settings.contrast}
                        onChange={(e) => handleChange('contrast', Number(e.target.value))}
                    />
                </label>
            </div>

            <div className="control-group">
                <label>
                pixel size: {settings.pixelSize}
                    <input
                        type="range"
                        min="1"
                        max="5"
                        step="1"
                        value={settings.pixelSize}
                        onChange={(e) => handleChange('pixelSize', Number(e.target.value))}
                    />
                </label>
            </div>
        </div>
    );
};
