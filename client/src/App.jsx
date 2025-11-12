import { useState } from 'react';
import './App.css';
import { Header } from './components/Header';
import { useTheme } from './hooks/useTheme';
import { UploadMode } from './components/modes/UploadMode';
import { WebcamMode } from './components/modes/WebcamMode';
import { FloatingAsciiBackground } from './components/FloatingAsciiBackground';

function App() {
  const [mode, setMode] = useState('webcam');
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <>
      <FloatingAsciiBackground /> {/* ✅ body 가장 뒤쪽으로 */}
      <div className="container">
        <Header isDarkMode={isDarkMode} onThemeToggle={toggleTheme} />
        <div className="mode-tabs">
          <button 
            className={mode === 'webcam' ? 'active' : ''}
            onClick={() => setMode('webcam')}
          >
            Webcam Mode
          </button>
          <button 
            className={mode === 'upload' ? 'active' : ''}
            onClick={() => setMode('upload')}
          >
            Image Mode
          </button>
        </div>
        {mode === 'webcam' && <WebcamMode isDarkMode={isDarkMode} />}
        {mode === 'upload' && <UploadMode />}
      </div>
    </>
  );
}

export default App;
