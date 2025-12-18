import { GoogleGenAI, Type } from "@google/genai";
import { TradeHistory, AiSignalResponse } from "../types.ts";

// SDK Requirement: API key must be obtained exclusively from process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export interface NewsAnalysisResult {
    sentiment: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL';
    summary: string;
    bullishRate: number; 
    bearishRate: number; 
    buyAt: string;
    sellAt: string;
    tp1: string;
    sl: string;
    consolidationZone: string; 
    isHighImportance: boolean;
    sources?: { uri: string; title: string }[];
}

/**
 * Analyzes market impact using Gemini 3 and Google Search grounding.
 */
export const analyzeNewsImpact = async (headline: string, symbol: string): Promise<NewsAnalysisResult | null> => {
    if (!process.env.API_KEY) return null;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: `Analyze the asset "${symbol}" based on current global news. Determine sentiment, specific price levels for a trade, and institutional strength rates.`,
            config: {
                tools: [{ googleSearch: {} }],
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        sentiment: { type: Type.STRING, enum: ['POSITIVE', 'NEGATIVE', 'NEUTRAL'] },
                        summary: { type: Type.STRING },
                        bullishRate: { type: Type.NUMBER },
                        bearishRate: { type: Type.NUMBER },
                        buyAt: { type: Type.STRING },
                        sellAt: { type: Type.STRING },
                        tp1: { type: Type.STRING },
                        sl: { type: Type.STRING },
                        consolidationZone: { type: Type.STRING },
                        isHighImportance: { type: Type.BOOLEAN }
                    },
                    required: ["sentiment", "summary", "buyAt", "sellAt", "tp1", "sl"]
                }
            }
        });

        if (response.text) {
            const data = JSON.parse(response.text) as NewsAnalysisResult;
            
            // SDK Requirement: ALWAYS extract and list grounding URLs
            const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
            if (groundingChunks) {
                data.sources = groundingChunks
                    .filter((chunk: any) => chunk.web)
                    .map((chunk: any) => ({
                        uri: chunk.web.uri,
                        title: chunk.web.title
                    }));
            }
            return data;
        }
        return null;
    } catch (error) {
        console.error("Institutional Analysis Error:", error);
        return null;
    }
};

/**
 * Generates technical signals with high-confidence reasoning.
 */
export const generateRoutiexSignal = async (symbol: string, price: number, timeframe: string, strategy: string, customScript?: string): Promise<AiSignalResponse | null> => {
    if (!process.env.API_KEY) return null;
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3-pro-preview', // Use Pro for complex signal synthesis
            contents: `Generate an institutional trade signal for ${symbol} using ${strategy} strategy at current price ${price}.`,
            config: { 
                tools: [{ googleSearch: {} }],
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        symbol: { type: Type.STRING },
                        action: { type: Type.STRING, enum: ["BUY", "SELL"] },
                        confidence: { type: Type.NUMBER },
                        entryZone: { type: Type.STRING },
                        tp1: { type: Type.STRING },
                        tp2: { type: Type.STRING },
                        tp3: { type: Type.STRING },
                        stopLoss: { type: Type.STRING },
                        reasoning: { type: Type.STRING },
                        timeframe: { type: Type.STRING }
                    },
                    required: ["symbol", "action", "confidence", "entryZone", "tp1", "stopLoss", "reasoning"]
                }
            }
        });

        if (response.text) {
            const data = JSON.parse(response.text) as AiSignalResponse;
            const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
            if (groundingChunks) {
                data.sources = groundingChunks
                    .filter((chunk: any) => chunk.web)
                    .map((chunk: any) => ({
                        uri: chunk.web.uri,
                        title: chunk.web.title
                    }));
            }
            return data;
        }
        return null;
    } catch (error) {
        console.error("Signal Execution Error:", error);
        return null;
    }
};

export const generateTradeFeedback = async (trades: TradeHistory[]): Promise<string> => {
  if (!process.env.API_KEY) return "Handshake failed.";
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Act as a Quant Mentor. Review this history: ${JSON.stringify(trades)}`,
  });
  return response.text || "Diagnostic unavailable.";
};