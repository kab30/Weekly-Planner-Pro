
import { GoogleGenAI, Type } from "@google/genai";
import { Task, DayOfWeek } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const suggestTasks = async (currentTasks: Task[], focusArea: string): Promise<Partial<Task>[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Based on the following existing weekly tasks, suggest 3 more relevant tasks for the week focusing on "${focusArea}". 
      Return only a JSON array of objects with 'title', 'day' (Monday-Friday), and 'priority' (low, medium, high).
      
      Current tasks: ${JSON.stringify(currentTasks.map(t => t.title))}
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              day: { type: Type.STRING, enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] },
              priority: { type: Type.STRING, enum: ['low', 'medium', 'high'] },
            },
            required: ['title', 'day', 'priority']
          }
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Error suggesting tasks:", error);
    return [];
  }
};
