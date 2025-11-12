import React from 'react';

export const AsciiRecorder = ({ onStart, onStop, isRecording }) => {
    return (
        <div className="recorder-controls" style={{ marginTop: '10px' }}>
            {!isRecording ? (
                <button onClick={onStart}>Start Recording</button>
            ) : (
                <button onClick={onStop}>Stop Recording</button>
            )}
        </div>
    );
};
