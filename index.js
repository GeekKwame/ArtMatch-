import { GoogleGenAI } from '@google/genai';

const outputImg = document.getElementById('output-img')

const ai = new GoogleGenAI({ 
    apiKey: import.meta.env.VITE_GEMINI_API_KEY,
    httpOptions: { baseUrl: 'http://localhost:5173/api' } // Route through Vite proxy to avoid CORS
});

document.getElementById("submit-btn").addEventListener("click", () => {
    const prompt = document.getElementById("instruction").value
    generateImage(prompt)
})

async function generateImage(prompt) {
    if (!prompt.trim()) {
        outputImg.innerHTML = '<h2>Please enter a description!</h2>';
        return;
    }
    
    try {
        outputImg.innerHTML = '<h2>Generating image... ⏳</h2>';
        const response = await ai.models.generateContent({
            model: 'gemini-3.1-flash-image-preview',
            contents: prompt,
        });

        const part = response.candidates[0].content.parts.find(p => p.inlineData);
        if (!part) throw new Error('No image returned in response');

        const { data, mimeType } = part.inlineData;
        outputImg.innerHTML = `<img src="data:${mimeType};base64,${data}">`;
    } catch (error) {
        console.error("Error generating image:", error);
        outputImg.innerHTML = `<h2>Error: ${error.message}</h2>`;
    }
}
//A 16th-century woman with long brown hair standing in front of a green vista with cloudy skies. She's looking at the viewer with a faint smile on her lips.
