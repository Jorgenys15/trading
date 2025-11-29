import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { AnalysisResult } from "../types";

const apiKey = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey });

const SYSTEM_INSTRUCTION = `You are a precision algorithmic trading engine designed for MetaTrader 5 (MT5).
Your singular goal is to analyze financial chart images and output strict, executable trading parameters.
You have ZERO tolerance for ambiguity.

PROTOCOL:
1. VALIDATION: First, verify if the image is a financial chart (Candlestick, Bar, or Line chart). If not, set "isChart" to false and abort.
2. ANALYSIS: Identify the asset (symbol), the precise trend, and key levels.
3. DECISION: Determine the trade action: 'BUY', 'SELL', or 'WAIT'. 
   - 'BUY': Bullish setup.
   - 'SELL': Bearish setup.
   - 'WAIT': No clear edge or low confidence.
4. PARAMETERS: Extract exact numeric values for Entry, Stop Loss, and Take Profits.
   - Prices MUST be pure numbers (e.g., 1.0532, 65000.50). Do not include currency symbols.
5. OUTPUT: Return strictly formatted JSON matching the schema.

WARNING: Do not hallucinate values. If the symbol is not clear, use "UNKNOWN".`;

export const analyzeChartImage = async (base64Image: string, mimeType: string): Promise<AnalysisResult> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: "Scan this chart. Output a precise trading signal JSON for MT5 execution. Define action (BUY/SELL), entry price, SL, and TPs."
            },
            {
              inlineData: {
                mimeType: mimeType,
                data: base64Image
              }
            }
          ]
        }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isChart: { type: Type.BOOLEAN, description: "True if the image is a financial chart, false otherwise." },
            asset: { type: Type.STRING, description: "Trading symbol in standard format (e.g., EURUSD, XAUUSD, BTCUSD)" },
            action: { type: Type.STRING, enum: ["BUY", "SELL", "WAIT"], description: "The trading decision." },
            entry: { type: Type.NUMBER, description: "Precise entry price level." },
            stopLoss: { type: Type.NUMBER, description: "Precise stop loss price level." },
            takeProfit1: { type: Type.NUMBER, description: "Conservative take profit level." },
            takeProfit2: { type: Type.NUMBER, description: "Extended take profit level." },
            strategy: { type: Type.STRING, description: "Technical reasoning for the algo logic (max 2 sentences)." },
            confidence: { type: Type.STRING, description: "Confidence level: High, Medium, Low" },
          },
          required: ["isChart", "asset", "action", "entry", "stopLoss", "takeProfit1", "takeProfit2", "strategy", "confidence"],
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");

    // Sanitization: Remove any markdown formatting if present (though responseMimeType should prevent this)
    const cleanText = text.replace(/```json|```/g, '').trim();

    return JSON.parse(cleanText) as AnalysisResult;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};

export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      const base64Data = result.split(',')[1];
      resolve(base64Data);
    };
    reader.onerror = (error) => reject(error);
  });
};