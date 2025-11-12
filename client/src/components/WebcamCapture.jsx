import { useEffect, useRef, useState } from 'react';
import { AsciiConverter } from '../utils/asciiConverter';
import { AsciiResult } from './AsciiResult';

export const WebcamCapture = ({ width = 80, settings, isDarkMode }) => {
    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const [asciiArt, setAsciiArt] = useState('');
    const [isStreaming, setIsStreaming] = useState(false);
    const [error, setError] = useState('');
    const converter = useRef(new AsciiConverter());

    const startWebcam = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { width: 640, height: 480 }
            });
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
                setIsStreaming(true);
                setError('');
            }
        } catch (err) {
            setError('웹캠 접근 권한이 필요합니다.');
            console.error(err);
        }
    };

    const stopWebcam = () => {
        if (videoRef.current && videoRef.current.srcObject) {
            const tracks = videoRef.current.srcObject.getTracks();
            tracks.forEach(track => track.stop());
            setIsStreaming(false);
        }
    };

    const captureFrame = () => {
        if (!videoRef.current || !canvasRef.current) return;

        const video = videoRef.current;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');

        const pixelSize = settings.pixelSize || 1;
        const scaledWidth = Math.floor(width / pixelSize);
        const scaledHeight = Math.floor((scaledWidth * video.videoHeight) / video.videoWidth);

        canvas.width = scaledWidth * pixelSize;
        canvas.height = scaledHeight * pixelSize;

        ctx.filter = `brightness(${100 + settings.brightness}%) contrast(${100 + settings.contrast}%)`;

        ctx.save();
        ctx.scale(-1, 1);
        ctx.drawImage(video, -canvas.width, 0, canvas.width, canvas.height);
        ctx.restore();

        const tempCanvas = document.createElement('canvas');
        tempCanvas.width = scaledWidth;
        tempCanvas.height = scaledHeight;
        const tempCtx = tempCanvas.getContext('2d');
        tempCtx.filter = ctx.filter;
        tempCtx.scale(-1, 1);
        tempCtx.drawImage(video, -scaledWidth, 0, scaledWidth, scaledHeight);

        const imageData = tempCtx.getImageData(0, 0, scaledWidth, scaledHeight);
        const ascii = converter.current.imageDataToAscii(imageData, scaledWidth, scaledHeight);
        setAsciiArt(ascii);
    };


    useEffect(() => {
        if (!isStreaming) return;
        const interval = setInterval(captureFrame, 100);
        return () => clearInterval(interval);
    }, [isStreaming, width, settings.pixelSize, settings.brightness, settings.contrast, isDarkMode]);

    useEffect(() => () => stopWebcam(), []);

    const handleReset = () => {
        stopWebcam();
        setAsciiArt('');
    };

    const handleDownload = () => {
        const blob = new Blob([asciiArt], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        return url;
    };

    return (
        <div className="webcam-capture">
            <div className="webcam-controls">
                {!isStreaming ? (
                    <button onClick={startWebcam}>Start</button>
                ) : (
                    <button onClick={stopWebcam}>Stop</button>
                )}
            </div>

            {error && <p className="error">{error}</p>}

            <video ref={videoRef} autoPlay playsInline style={{ display: 'none' }} />
            <canvas ref={canvasRef} style={{ display: 'none' }} />

            {asciiArt && (
                <AsciiResult
                    asciiArt={asciiArt}
                    downloadUrl={handleDownload()}
                    onReset={handleReset}
                    pixelSize={settings.pixelSize}
                    showRecorder={true}
                />
            )}
        </div>
    );
};
