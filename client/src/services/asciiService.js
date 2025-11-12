const API_BASE_URL = 'http://localhost:8080';

export const asciiService = {
    async uploadImage(file, options = {}) {
        const formData = new FormData();
        formData.append('image', file);

        formData.append('width', options.width || 80);
        formData.append('brightness', options.brightness || 0);
        formData.append('contrast', options.contrast || 0);

        const response = await fetch(`${API_BASE_URL}/api/upload`, {
            method: 'POST',
            body: formData,
        });

        if (!response.ok) {
            throw new Error('서버 응답 오류');
        }

        return await response.json();
    },

    getDownloadUrl(filename) {
        return `${API_BASE_URL}${filename}`;
    }
};