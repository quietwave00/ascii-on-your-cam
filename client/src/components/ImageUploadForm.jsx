import { useState } from 'react';
import { AsciiConverter } from '../utils/asciiConverter';
import { AsciiCanvas } from './AsciiCanvas';

export const ImageUploadForm = ({ settings }) => {
    const [asciiArt, setAsciiArt] = useState('');
    const converter = new AsciiConverter();

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const img = new Image();
        img.src = URL.createObjectURL(file);
        img.onload = () => {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');

            const scaledWidth = settings.width;
            const scaledHeight = (img.height / img.width) * scaledWidth;
            canvas.width = scaledWidth;
            canvas.height = scaledHeight;

            ctx.drawImage(img, 0, 0, scaledWidth, scaledHeight);
            const imageData = ctx.getImageData(0, 0, scaledWidth, scaledHeight);

            const ascii = converter.imageDataToAscii(
                imageData,
                scaledWidth,
                scaledHeight
            );
            setAsciiArt(ascii);
        };
    };

    return (
        <div>
            <input type="file" accept="image/*" onChange={handleImageUpload} />
            <AsciiCanvas asciiArt={asciiArt} pixelSize={settings.pixelSize} />
        </div>
    );
};
