import { GoogleGenerativeAI } from "@google/generative-ai";

const KEY = import.meta.env.VITE_API_KEY
console.log(KEY)
const genAI = new GoogleGenerativeAI(`${KEY}`);

export const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash"});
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