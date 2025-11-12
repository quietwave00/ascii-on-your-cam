// utils/asciiConverter.js
export class AsciiConverter {
    constructor(chars = "@%#*+=-:. ") {
        this.asciiChars = chars;
    }

    imageDataToAscii(imageData, width, height) {
        let ascii = "";
        const data = imageData.data;
        for (let y = 0; y < height; y++) {
            for (let x = 0; x < width; x++) {
                const idx = (y * width + x) * 4;
                const r = data[idx];
                const g = data[idx + 1];
                const b = data[idx + 2];
                const brightness = (r + g + b) / 3;
                const charIndex = Math.floor(
                    (brightness / 255) * (this.asciiChars.length - 1)
                );
                ascii += this.asciiChars[charIndex] + this.asciiChars[charIndex];
            }
            ascii += "\n";
        }
        return ascii;
    }
}
