
import { GoogleGenAI, Type } from "@google/genai";
import type { Team } from '../types';

const getApiKey = () => {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
        throw new Error("API_KEY environment variable not set.");
    }
    return apiKey;
};

export const getAITeamStrengths = async (teams: Team[]): Promise<Team[]> => {
    const ai = new GoogleGenAI({ apiKey: getApiKey() });
    
    const teamNames = teams.map(t => t.name).join(', ');

    const prompt = `
        As a world-class football analyst, evaluate the following teams: ${teamNames}.
        Based on their recent performance, historical data, and player quality, assign a "goal-scoring potential" or "strength" score to each team, from 1 (very weak) to 100 (world-class).
        Return the results as a JSON array. Each object in the array should have a "name" and "strength" property.
    `;

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        name: {
                            type: Type.STRING,
                            description: "The name of the football team.",
                        },
                        strength: {
                            type: Type.NUMBER,
                            description: "The assigned strength score from 1 to 100.",
                        },
                    },
                    required: ["name", "strength"],
                },
            },
        },
    });

    const jsonText = response.text.trim();
    const predictions: { name: string; strength: number }[] = JSON.parse(jsonText);

    const updatedTeams = teams.map(team => {
        const prediction = predictions.find(p => p.name.toLowerCase() === team.name.toLowerCase());
        return prediction ? { ...team, strength: Math.round(prediction.strength) } : team;
    });

    return updatedTeams;
};
