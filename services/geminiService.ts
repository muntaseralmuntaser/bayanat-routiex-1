import { GoogleGenAI, Type } from "@google/genai";
import { TradeHistory, AiSignalResponse } from "../types";

// Fix: Always use direct process.env.API_KEY initialization as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export interface NewsAnalysisResult {
    sentiment: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL';
    dxyImpact: 'BULLISH' | 'BEARISH' | 'NEUTRAL';
    summary: string;
    reasoning: string;
    prediction: 'Bullish Breakout' | 'Bearish Breakdown' | 'Range/Neutral' | 'Volatility Spike';
    confidenceScore: number;
    bullishRate: number; // Rate of increase (0-100)
    bearishRate: number; // Rate of decrease (0-100)
    buyAt: string;
    sellAt: string;
    tp1: string;
    tp2: string;
    tp3: string;
    sl: string;
    consolidationZone: string; 
    impactDescription: string;
    isHighImportance: boolean;
    // Fix: Added sources to store extracted grounding metadata
    sources?: { uri: string; title: string }[];
}

export const analyzeNewsImpact = async (headline: string, symbol: string): Promise<NewsAnalysisResult | null> => {
    if (!process.env.API_KEY) return null;

    try {
        // Fix: Prompt refined to ensure strictly valid JSON structure even when tools are present
        const prompt = `
        Act as a Quantitative Hedge Fund Strategist. 
        Perform a deep intelligence scan for the asset "${symbol}".
        
        Using Google Search to find the latest news from the last 24 hours:
        1. Summarize the most impactful current news (AI Intelligence Summary).
        2. Determine the market Sentiment (POSITIVE/NEGATIVE/NEUTRAL) and discuss why.
        3. Analyze specific entry points for a trade based on simulated Stochastic 14,4,4 logic.
        4. Calculate the "Rate of Increase" (Bullish Strength 0-100) and "Rate of Decrease" (Bearish Strength 0-100).
        5. Provide specific Buy/Sell price levels, 3 Take Profits (TP), and 1 Stop Loss (SL).
        6. Identify the "Consolidation Area" where price is likely to range.
        7. Flag if the news is "High Importance" (FEATURED/IMPORTANT).

        Output strictly in JSON format.
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: prompt,
            config: {
                tools: [{ googleSearch: {} }],
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        sentiment: { type: Type.STRING },
                        summary: { type: Type.STRING },
                        bullishRate: { type: Type.NUMBER },
                        bearishRate: { type: Type.NUMBER },
                        buyAt: { type: Type.STRING },
                        sellAt: { type: Type.STRING },
                        tp1: { type: Type.STRING },
                        tp2: { type: Type.STRING },
                        tp3: { type: Type.STRING },
                        sl: { type: Type.STRING },
                        consolidationZone: { type: Type.STRING },
                        prediction: { type: Type.STRING },
                        isHighImportance: { type: Type.BOOLEAN }
                    },
                    required: ["sentiment", "summary", "buyAt", "sellAt", "tp1", "sl", "bullishRate", "bearishRate"]
                }
            }
        });

        if (response.text) {
            // Fix: Improved cleanup logic for response.text parsing
            let cleanJson = response.text.trim();
            if (cleanJson.startsWith('```')) {
                cleanJson = cleanJson.replace(/^```(?:json)?\s*/, '').replace(/\s*```$/, '');
            }
            const data = JSON.parse(cleanJson) as NewsAnalysisResult;
            
            // Fix: MUST ALWAYS extract URLs from groundingChunks when googleSearch tool is used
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
        console.error("News Analysis Error", error);
        return null;
    }
};

export const generateRoutiexSignal = async (symbol: string, price: number, timeframe: string, strategy: string, customScript?: string): Promise<AiSignalResponse | null> => {
    if (!process.env.API_KEY) return null;
    try {
        const prompt = `Generate trade signal for ${symbol} using ${strategy}. Return strictly JSON with: symbol, action, confidence, entryZone, tp1, tp2, tp3, stopLoss, reasoning, timeframe.`;
        const response = await ai.models.generateContent({
            model: 'gemini-3-pro-preview',
            contents: prompt,
            config: { tools: [{ googleSearch: {} }] }
        });
        if (response.text) {
            // Fix: Improved JSON block cleaning
            let cleanText = response.text.trim();
            if (cleanText.startsWith('```')) {
                cleanText = cleanText.replace(/^```(?:json)?\s*/, '').replace(/\s*```$/, '');
            }
            const data = JSON.parse(cleanText) as AiSignalResponse;

            // Fix: MUST ALWAYS extract URLs from groundingChunks when googleSearch tool is used as per SDK guidelines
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
        console.error("Signal Error:", error);
        return null;
    }
};

export const generateTradeFeedback = async (trades: TradeHistory[]): Promise<string> => {
  if (!process.env.API_KEY) return "API Key Missing.";
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Review the following trading history and provide expert feedback: ${JSON.stringify(trades)}`,
  });
  return response.text || "No feedback available.";
};