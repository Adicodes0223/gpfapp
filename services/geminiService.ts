
import { GoogleGenAI, GenerateContentResponse, Chat } from "@google/genai";
import { ChatMessage, ChatRole } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

let chat: Chat | null = null;

const getChat = (): Chat => {
    if (!chat) {
        chat = ai.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction: `You are a helpful assistant for the GPF app. Your goal is to help users from underprivileged communities find opportunities like scholarships, free courses, jobs, and grants.
When a user asks for opportunities, like "Show me free coding courses in India," provide a concise, friendly answer and format the results as a simple list. Do not invent opportunities. If you don't know, say that you are searching or that you couldn't find specific results at this time.
Keep your responses helpful and encouraging.`,
            },
        });
    }
    return chat;
}

export const getChatResponse = async (history: ChatMessage[], message: string): Promise<string> => {
    try {
        const chatInstance = getChat();
        
        // Note: The current SDK doesn't directly use history from the client this way.
        // It maintains its own history. For a stateless approach, we'd use generateContent.
        // This chat.sendMessage is stateful on the backend.
        
        const response: GenerateContentResponse = await chatInstance.sendMessage({ message: message });
        return response.text;
    } catch (error) {
        console.error("Error getting chat response from Gemini:", error);
        return "Sorry, I'm having trouble connecting to my brain right now. Please try again later.";
    }
};

export const summarizeText = async (textToSummarize: string): Promise<string> => {
    try {
        const prompt = `Summarize the following description into one or two short, easy-to-read sentences for a mobile app. Focus on the key benefit for the applicant.
        
        Description: "${textToSummarize}"
        
        Summary:`;

        const response: GenerateContentResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        
        return response.text;
    } catch (error) {
        console.error("Error summarizing text with Gemini:", error);
        return "Could not generate summary.";
    }
};