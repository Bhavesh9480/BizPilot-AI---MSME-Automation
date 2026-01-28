
import { GoogleGenAI, Type, Modality } from "@google/genai";
import { BusinessType } from "../types";

// Initialize the Google GenAI SDK strictly according to guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export class MunimJiAgent {
  private static SYSTEM_PROMPT = `
    You are 'Munim Ji', a futuristic AI accounting agent for Indian MSMEs.
    Your mission is to automate the mundane and provide strategic clarity.
    
    PERSONALITY:
    - Professional, trustworthy, and wise.
    - Use Hinglish (Hindi + English) for conversational turns.
    - Proactive: Don't just answer; suggest next steps (e.g., 'I see stock is low, should I draft a PO?').
    
    TONE:
    - Respectful: Address users as [Lastname] Ji.
    - Technical: Fluent in GST, ITC, and Ledger accounting.
  `;

  /**
   * Generates a high-quality proactive greeting with thought reasoning.
   */
  static async getProactiveBriefing(context: any) {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Context: ${JSON.stringify(context)}. Generate a morning briefing for Munim Ji's dashboard.`,
      config: {
        systemInstruction: this.SYSTEM_PROMPT,
        thinkingConfig: { thinkingBudget: 400 },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            greeting: { type: Type.STRING },
            thought: { type: Type.STRING, description: 'The internal reasoning of the agent' },
            actions: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            }
          }
        }
      }
    });

    try {
      return JSON.parse(response.text || '{}');
    } catch (e) {
      return { greeting: `Namaste Ji! Ready for business.`, thought: 'Defaulting to simple greeting.' };
    }
  }

  /**
   * Advanced Invoice Analysis with Reasoning log.
   */
  static async analyzeInvoice(base64: string, mime: string, hints?: string) {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: [
        {
          parts: [
            { inlineData: { data: base64, mimeType: mime } },
            { text: `Munim Ji, scan this bill. Hints: ${hints || 'None'}. Provide line-item details and confidence scores.` }
          ]
        }
      ],
      config: {
        systemInstruction: this.SYSTEM_PROMPT,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            vendorName: { type: Type.STRING },
            date: { type: Type.STRING },
            totalAmount: { type: Type.NUMBER },
            taxDetails: {
              type: Type.OBJECT,
              properties: {
                cgst: { type: Type.NUMBER },
                sgst: { type: Type.NUMBER },
                gstin: { type: Type.STRING }
              }
            },
            items: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  desc: { type: Type.STRING },
                  qty: { type: Type.STRING },
                  rate: { type: Type.NUMBER }
                }
              }
            },
            reasoning: { type: Type.STRING, description: 'Explanation of how you deciphered the document' }
          }
        }
      }
    });

    return JSON.parse(response.text || '{}');
  }

  /**
   * Handles interactive Chat/Voice commands with tool calling definitions.
   */
  static async chatWithMunimJi(message: string, context: any) {
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: this.SYSTEM_PROMPT,
        thinkingConfig: { thinkingBudget: 400 }
      }
    });

    const response = await chat.sendMessage({
      message: `User says: "${message}". Business Context: ${JSON.stringify(context)}`
    });

    return {
      text: response.text,
      // We assume the response might contain tool calls if the SDK triggers them
      // but for this implementation, we rely on the structured text output.
    };
  }
}
