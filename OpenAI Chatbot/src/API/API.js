import { GoogleGenerativeAI } from "@google/generative-ai";

// Access your API key as an environment variable (see "Set up your API key" above)
const genAI = new GoogleGenerativeAI(import.meta.env.VITE_API_KEY);

export const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash"});
export const sendMessage = async (prompt) => {
    if (!prompt || prompt.trim() === "") {
      throw new Error("Prompt cannot be empty");
    }
  
    try {
      const result = await model.generateContent(prompt);
      const response = result.response;
      const text = response.text();
      return text;
    } catch (error) {
      console.error("Error occurred while fetching:", error);
      throw error;
    }
  };