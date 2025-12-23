const GEMINI_MODEL = "gemini-2.5-flash-preview-09-2025";
// TODO: Access API key from environment variables for security
// const apiKey = import.meta.env.VITE_GEMINI_API_KEY; 
const apiKey = import.meta.env.VITE_GEMINI_API_KEY || ""; 


export const callGemini = async (prompt, systemPrompt = "") => {
  if (!apiKey) {
    console.error("❌ ERROR: API Key Gemini belum terdeteksi!");
    console.error("Pastikan Anda sudah membuat file .env dan mengisi VITE_GEMINI_API_KEY");
    return "⚠️ **Sistem Error**: API Key belum dikonfigurasi. Mohon cek console browser untuk detailnya.";
  }
  
  console.log("🚀 Mengirim request ke Gemini...");

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${apiKey}`;
  const payload = {
    contents: [{ parts: [{ text: prompt }] }],
    systemInstruction: { parts: [{ text: systemPrompt }] }
  };

  let delay = 1000;
  for (let i = 0; i < 5; i++) {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const data = await response.json();
      return data.candidates?.[0]?.content?.parts?.[0]?.text;
    } catch (error) {
      if (i === 4) throw error;
      await new Promise(resolve => setTimeout(resolve, delay));
      delay *= 2;
    }
  }
};
