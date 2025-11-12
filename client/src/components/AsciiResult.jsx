import { useEffect, useRef, useState } from 'react';
import { AsciiRecorder } from './AsciiRecorder';
import { useTheme } from '../hooks/useTheme';
import { CopyButton } from './CopyButton';
import { SERVER_HOST } from '../global/global';

export const AsciiResult = ({
    asciiArt,
    onReset,
    pixelSize = 1,
    showRecorder = false,
    showCopyButton = false
}) => {
    const { isDarkMode } = useTheme();
    const [isRecording, setIsRecording] = useState(false);
    const [recordedUrl, setRecordedUrl] = useState(null);
    const [isConverting, setIsConverting] = useState(false);

    const canvasRef = useRef(null);
    const recorderRef = useRef(null);
    const chunksRef = useRef([]);
    const asciiRef = useRef(asciiArt);

    useEffect(() => {
        asciiRef.current = asciiArt;
    }, [asciiArt]);

    const drawAsciiToCanvas = () => {
        const canvas = canvasRef.current;
        if (!canvas || !asciiRef.current || typeof asciiRef.current !== 'string') return;

        const lines = asciiRef.current.split('\n').filter(line => line.length > 0);
        const fontSize = 6 * pixelSize;
        const ctx = canvas.getContext('2d');
        ctx.font = `${fontSize}px monospace`;

        const maxLineLength = Math.max(...lines.map(line => ctx.measureText(line).width));

        canvas.width = maxLineLength;
        canvas.height = lines.length * fontSize;

        ctx.fillStyle = isDarkMode ? '#000' : '#fff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.font = `${fontSize}px monospace`;
        ctx.fillStyle = isDarkMode ? '#fff' : '#000';
        ctx.textBaseline = 'top';

        lines.forEach((line, i) => ctx.fillText(line, 0, i * fontSize));
    };

    useEffect(() => {
        drawAsciiToCanvas();
    }, [asciiArt, pixelSize, isDarkMode]);

    // WebM → MP4 변환
    const convertToMp4 = async (webmBlob) => {
        setIsConverting(true);
        try {
            const formData = new FormData();
            formData.append("video", webmBlob, "ascii.webm");

            const res = await fetch(`${SERVER_HOST}/api/convert`, {
                method: "POST",
                body: formData,
            });

            if (!res.ok) throw new Error("서버 변환 실패");

            const blob = await res.blob();
            const url = URL.createObjectURL(blob);
            setRecordedUrl({ url, extension: "mp4" });
        } catch (err) {
            console.error("서버 변환 실패:", err);
        } finally {
            setIsConverting(false);
        }
    };

    const handleStartRecording = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);

        // ✅ iOS에서는 Safari 엔진 때문에 webm 대신 mp4로 시도
        let mimeType = 'video/webm;codecs=vp8';
        if (isIOS && MediaRecorder.isTypeSupported('video/mp4')) {
            mimeType = 'video/mp4';
        }

        console.log("🎥 Using mimeType:", mimeType);

        const stream = canvas.captureStream(30);

        let recorder;
        try {
            recorder = new MediaRecorder(stream, { mimeType });
        } catch (e) {
            console.warn("MediaRecorder mimeType 지원 안 함, 기본값으로 재시도:", e);
            recorder = new MediaRecorder(stream);
        }

        chunksRef.current = [];

        recorder.ondataavailable = (e) => {
            if (e.data.size > 0) chunksRef.current.push(e.data);
        };

        recorder.onstop = async () => {
            const blob = new Blob(chunksRef.current, { type: mimeType });
            await convertToMp4(blob);
        };

        recorderRef.current = recorder;
        recorder.start();
        setIsRecording(true);
    };

    const handleStopRecording = () => {
        if (recorderRef.current) {
            recorderRef.current.stop();
            setIsRecording(false);
        }
    };

    useEffect(() => {
        if (!isRecording) return;
        const interval = setInterval(drawAsciiToCanvas, 100);
        return () => clearInterval(interval);
    }, [isRecording, asciiArt]);

    return (
        <div className="result">
            {asciiArt && (
                <>
                    <pre
                        ref={asciiRef}
                        style={{
                            fontSize: `${6 * pixelSize}px`,
                            lineHeight: `${6 * pixelSize}px`,
                            fontFamily: 'monospace',
                            whiteSpace: 'pre',
                            overflow: 'auto',
                            padding: '10px',
                            backgroundColor: isDarkMode ? '#000' : '#fff',
                            color: isDarkMode ? '#fff' : '#000'
                        }}
                    >
                        {asciiArt}
                    </pre>

                    {asciiArt && showCopyButton && (
                        <CopyButton text={asciiArt} canvasRef={canvasRef} />
                    )}

                    <canvas ref={canvasRef} style={{ display: 'none' }} />

                    {!showRecorder && (
                        <div className="actions">
                            <button onClick={onReset}>Try Another Image</button>
                        </div>
                    )}

                    {showRecorder && (
                        <AsciiRecorder
                            onStart={handleStartRecording}
                            onStop={handleStopRecording}
                            isRecording={isRecording}
                        />
                    )}

                    {isConverting && (
                        <div style={{ marginTop: '10px', padding: '10px', textAlign: 'center' }}>
                            <p>Converting...</p>
                        </div>
                    )}

                    {recordedUrl && showRecorder && !isConverting && (
                        <div style={{ marginTop: '10px' }}>
                            <video src={recordedUrl.url} controls style={{ width: '100%' }} />
                            <a href={recordedUrl.url} download={`ascii_recording.${recordedUrl.extension}`}>
                                🎞 Download
                            </a>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};
