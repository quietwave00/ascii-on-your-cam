import { useState } from 'react';
import { ControlPanel } from '../ControlPanel';
import { WebcamCapture } from '../WebcamCapture';


export const WebcamMode = ({ isDarkMode }) => {
    const [settings, setSettings] = useState({
        width: 60,
        brightness: 0,
        contrast: 0,
        pixelSize: 1,
    });

    return (
        <div className="webcam-mode">
            <WebcamCapture width={settings.width} settings={settings} isDarkMode={isDarkMode}/>
            <ControlPanel settings={settings} onChange={setSettings} />
        </div>
    );
};
