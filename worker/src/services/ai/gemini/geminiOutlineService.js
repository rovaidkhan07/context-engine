// Gemini Outline Service
// Handles outline generation with Gemini API

import { GeminiCoreService } from './geminiCoreService.js';

export class GeminiOutlineService {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.core = new GeminiCoreService(apiKey);
  }

  // Generate outline for content
  async generateOutline(topic, contentType = 'blog') {
    try {
      const outlinePrompt = `Create a detailed outline for a ${contentType} about "${topic}".

IMPORTANT: You must respond with ONLY a valid JSON object. Do not include any markdown formatting, code blocks, or additional text.

Return a JSON object with this exact structure:
{
  "title": "Main title for the ${contentType}",
  "subtitle": "Compelling subtitle",
  "sections": [
    {
      "heading": "Section heading",
      "subsections": ["Subsection 1", "Subsection 2", "Subsection 3"],
      "key_points": ["Key point 1", "Key point 2", "Key point 3"]
    }
  ],
  "estimated_word_count": "Approximate word count",
  "estimated_reading_time": "Estimated reading time in minutes"
}

Make the outline comprehensive, well-structured, and engaging.`;

      const outlineContent = await this.core.generateContent(outlinePrompt, {
        maxOutputTokens: 2000,
        temperature: 0.7
      });

      // Parse the JSON response
      try {
        let jsonContent = outlineContent.trim();
        
        // Remove markdown code blocks if present
        if (jsonContent.includes('```json')) {
          const jsonMatch = jsonContent.match(/```json\s*\n?([\s\S]*?)\n?\s*```/);
          if (jsonMatch) {
            jsonContent = jsonMatch[1].trim();
          }
        }
        
        // Remove any leading/trailing text that's not JSON
        const jsonStart = jsonContent.indexOf('{');
        const jsonEnd = jsonContent.lastIndexOf('}') + 1;
        if (jsonStart !== -1 && jsonEnd > jsonStart) {
          jsonContent = jsonContent.substring(jsonStart, jsonEnd);
        }
        
        return JSON.parse(jsonContent);
      } catch (parseError) {
        console.error('Error parsing outline JSON:', parseError);
        // Fallback to simple structure
        return {
          title: topic,
          subtitle: `A comprehensive guide about ${topic}`,
          sections: [
            {
              heading: 'Introduction',
              subsections: ['Overview', 'Key Concepts'],
              key_points: ['Main point 1', 'Main point 2']
            }
          ],
          estimated_word_count: '800-1000 words',
          estimated_reading_time: '5-7 minutes'
        };
      }
    } catch (error) {
      console.error('Error generating outline with Gemini:', error);
      throw error;
    }
  }
}
