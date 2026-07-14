import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import { GoogleGenAI } from '@google/genai';

@Injectable()
export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY!,
    });
  }

  async generateRecommendations(prompt: string): Promise<string> {
    const models = [
      'gemini-3.5-flash',
      'gemini-flash-latest',
      'gemini-2.0-flash',
    ];

    let lastError: unknown;

    for (const model of models) {
      try {
        console.log(`Trying model: ${model}`);

        const response = await this.ai.models.generateContent({
          model,
          contents: prompt,
        });

        return response.text ?? 'No recommendations generated.';
      } catch (error) {
        console.log(`${model} failed.`);
        lastError = error;
      }
    }

    throw new ServiceUnavailableException(
      'All Gemini models are currently unavailable. Please try again in a few minutes.',
      {
        cause: lastError as Error,
      },
    );
  }
}