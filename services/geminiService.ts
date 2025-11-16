import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // This is a fallback for development and should not be hit in production
  console.warn("API_KEY for Gemini is not set in environment variables.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const generateContentWithFallback = async (prompt: string, fallback: string): Promise<string> => {
    if (!API_KEY) {
        return Promise.resolve(fallback);
    }
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Errore durante la chiamata all'API Gemini:", error);
        return fallback;
    }
};

export const summarizeDocument = async (fileName: string): Promise<string> => {
  const prompt = `Fornisci un riepilogo conciso e professionale, in italiano, di un ipotetico documento chiamato "${fileName}". Il riepilogo dovrebbe essere lungo circa 1-2 frasi.`;
  const fallback = `Riepilogo fittizio per ${fileName}: Questo documento sembra trattare argomenti importanti che richiedono un'attenta revisione e analisi. (Nessuna chiave API trovata)`;
  return generateContentWithFallback(prompt, fallback);
};

export const summarizeMergeAction = async (fileNames: string[]): Promise<string> => {
    const prompt = `Genera un riepilogo conciso, in italiano, per un nuovo documento PDF creato unendo i seguenti file: ${fileNames.join(', ')}. Spiega brevemente che il documento è il risultato di questa fusione.`;
    const fallback = `Questo documento è stato creato unendo i seguenti file: ${fileNames.join(', ')}. (Nessuna chiave API trovata)`;
    return generateContentWithFallback(prompt, fallback);
};

export const summarizeSplitAction = async (originalFileName: string, newFileName: string): Promise<string> => {
    const prompt = `Genera un riepilogo conciso, in italiano, per un nuovo documento PDF chiamato "${newFileName}", che è stato creato dividendo il documento originale "${originalFileName}". Spiega brevemente che questo file rappresenta una parte del documento originale.`;
    const fallback = `Questo documento, "${newFileName}", è una sezione estratta dal file originale "${originalFileName}". (Nessuna chiave API trovata)`;
    return generateContentWithFallback(prompt, fallback);
};