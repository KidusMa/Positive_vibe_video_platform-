import { GoogleGenAI } from "@google/genai";
import type { ChatConversation, User } from '../types';

// Ensure the API key is available in the environment variables
const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  throw new Error("API_KEY is not set in environment variables.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

type Sentiment = 'Positive' | 'Negative' | 'Neutral';

/**
 * Analyzes the sentiment of a given comment using the Gemini API.
 * @param comment The text of the comment to analyze.
 * @returns A promise that resolves to 'Positive', 'Negative', or 'Neutral'.
 */
export const analyzeCommentSentiment = async (comment: string): Promise<Sentiment> => {
  if (!comment || comment.trim().length === 0) {
    return 'Neutral';
  }

  const prompt = `Analyze the sentiment of the following comment. Your response must be a single word: "Positive", "Negative", or "Neutral".

Comment: "${comment}"`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const sentimentText = response.text.trim();

    if (sentimentText === 'Positive' || sentimentText === 'Negative' || sentimentText === 'Neutral') {
      return sentimentText;
    } else {
      console.warn(`Unexpected sentiment response: "${sentimentText}". Defaulting to Neutral.`);
      // Default to a safe value if the response is not what we expect
      return 'Neutral';
    }
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    // Re-throw the error to be handled by the calling function
    throw new Error("Failed to analyze sentiment due to an API error.");
  }
};

/**
 * Generates an AI-powered reply based on the conversation history.
 * @param conversation The chat conversation object.
 * @param currentUser The currently logged-in user.
 * @returns A promise that resolves to a suggested reply string.
 */
export const generateAutoReply = async (conversation: ChatConversation, currentUser: User): Promise<string> => {
  const lastMessage = conversation.messages[conversation.messages.length - 1];
  
  // Don't generate a reply if the current user sent the last message
  if (!lastMessage || lastMessage.sender.username === currentUser.username) {
    return ""; 
  }

  const history = conversation.messages
    .slice(-10) // Use last 10 messages for context
    .map(msg => `${msg.sender.username}: ${msg.text}`)
    .join('\n');

  const prompt = `You are replying to a message in a friendly and positive social media chat. Your username is ${currentUser.username}.
Based on the following conversation history, write a short, natural-sounding reply to the last message from ${lastMessage.sender.username}.

Conversation:
${history}

Your reply:`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text.trim();
  } catch (error) {
    console.error("Error calling Gemini API for auto-reply:", error);
    throw new Error("Failed to generate AI reply.");
  }
};