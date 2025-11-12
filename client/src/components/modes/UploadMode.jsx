import { useState } from 'react';
import { AsciiConverter } from '../../utils/asciiConverter';
import { ImageUploadForm } from '../ImageUploadForm';
import { AsciiResult } from '../AsciiResult';
import { ControlPanel } from '../ControlPanel';

export const UploadMode = () => {
    const [asciiArt, setAsciiArt] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [selectedFile, setSelectedFile] = useState(null);
    const [showControls, setShowControls] = useState(false);
    const [settings, setSettings] = useState({
        width: 80,
        brightness: 0,
        contrast: 0,
        pixelSize: 1
    });

    const asciiConverter = new AsciiConverter();

    const handleFileSelect = (e) => {
        const file = e.target.files[0];
        if (file) setSelectedFile(file);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!selectedFile) return;

        setLoading(true);
        setError('');

        try {
            const image = await loadImage(selectedFile);
            const ascii = await convertImageToAscii(image, settings);
            setAsciiArt(ascii);
        } catch (err) {
            console.error(err);
            setError('이미지를 변환할 수 없습니다.');
        } finally {
            setLoading(false);
        }
    };

    const loadImage = (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => {
                const img = new Image();
                img.onload = () => resolve(img);
                img.onerror = reject;
                img.src = reader.result;
            };
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    };

    const convertImageToAscii = (img, settings) => {
        const canvas = document.createElement('canvas');
        const aspectRatio = img.height / img.width;
        const width = settings.width;
        const height = Math.floor(width * aspectRatio);

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');

        // 밝기/대비 보정
        ctx.filter = `brightness(${100 + settings.brightness}%) contrast(${100 + settings.contrast}%)`;
        ctx.drawImage(img, 0, 0, width, height);

        const imageData = ctx.getImageData(0, 0, width, height);
        return asciiConverter.imageDataToAscii(imageData, width, height);
    };

    const handleReset = () => {
        setAsciiArt('');
        setSelectedFile(null);
        setSettings({ width: 80, brightness: 0, contrast: 0 });
    };

    return (
        <div className="upload-mode">
            <form onSubmit={handleSubmit}>
                <input
                    type="file"
                    name="image"
                    accept="image/*"
                    required
                    disabled={loading}
                    onChange={handleFileSelect}
                />
                <button className="start" type="submit" disabled={loading || !selectedFile}>
                    {loading ? 'Converting...' : 'Convert'}
                </button>
            </form>

            <button
                type="button"
                onClick={() => setShowControls(prev => !prev)}
                disabled={!selectedFile}
            >
                {showControls ? 'Close' : 'Options'}
            </button>

            {showControls && (
                <ControlPanel settings={settings} onChange={setSettings} />
            )}

            {error && <p className="error">{error}</p>}

            <AsciiResult
                asciiArt={asciiArt}
                onReset={handleReset}
                pixelSize={settings.pixelSize}
                showCopyButton={true}
            />
        </div>
    );
};
