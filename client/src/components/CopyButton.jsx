import React, { useState } from 'react';
export const CopyButton = ({ text, canvasRef }) => {
  const [copied, setCopied] = useState(false);
  const [copyMode, setCopyMode] = useState('text'); // 'text' or 'image'

const normalizeAscii = (ascii) => {
  let cleaned = ascii.replace(/[\u200B-\u200D\uFEFF]/g, '');
  
  const lines = cleaned.split('\n');
  const maxLen = Math.max(...lines.map(line => line.length));
  
  return lines.map(line => {
    const normalized = line.replace(/\t/g, '  ');
    return normalized.padEnd(maxLen, ' ');
  }).join('\n');
};

  const handleCopyText = async () => {
    if (!text) return;
    try {
      const normalizedText = normalizeAscii(text);
      await navigator.clipboard.writeText(normalizedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error('복사 실패:', err);
      alert('복사할 수 없습니다. 브라우저 권한을 확인해주세요.');
    }
  };

  const handleCopyImage = async () => {
    if (!canvasRef?.current) return;
    try {
      const canvas = canvasRef.current;
      const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
      await navigator.clipboard.write([
        new ClipboardItem({ 'image/png': blob })
      ]);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error('이미지 복사 실패:', err);
      alert('이미지 복사를 지원하지 않는 브라우저입니다.');
    }
  };

  const handleCopy = () => {
    if (copyMode === 'image') {
      handleCopyImage();
    } else {
      handleCopyText();
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'center', margin: '10px auto' }}>
      <div style={{ display: 'flex', gap: '8px' }}>
        <button
          onClick={() => setCopyMode('text')}
          style={{
            padding: '4px 12px',
            backgroundColor: copyMode === 'text' ? '#333' : '#333',
            color: '#fff',
            border: 'none',
            fontSize: '11px',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Text
        </button>
        <button
          onClick={() => setCopyMode('image')}
          style={{
            padding: '4px 12px',
            backgroundColor: copyMode === 'image' ? '#333' : '#333',
            color: '#fff',
            border: 'none',
            fontSize: '11px',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Image
        </button>
      </div>
      <button
        onClick={handleCopy}
        disabled={!text}
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          width: '100%',
          maxWidth: '130px',
          height: '33px',
          backgroundColor: '#333333',
          color: '#fff',
          border: 'none',
          fontSize: '13px',
          borderRadius: '6px',
          cursor: text ? 'pointer' : 'not-allowed',
          opacity: text ? 1 : 0.5,
          transition: 'background-color 0.3s, transform 0.2s',
        }}
      >
        {copied ? 'Copied!' : `Copy ${copyMode === 'image' ? 'Image' : 'Text'}`}
      </button>
    </div>
  );
};