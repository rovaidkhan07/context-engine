// Gemini Blog Service
// Handles blog-specific generation with Gemini API

import { GeminiCoreService } from './geminiCoreService.js';
import { GeminiBlogParserService } from './geminiBlogParserService.js';

export class GeminiBlogService {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.core = new GeminiCoreService(apiKey);
    this.parser = new GeminiBlogParserService();
  }

  // Generate comprehensive blog post with all elements
  async generateComprehensiveBlog(prompt, brandKit = null, options = {}) {
    try {
      // Build brand context from brand kit
      let brandContext = '';
      if (brandKit) {
        brandContext = `
Brand Information:
- Brand Name: ${brandKit.name || 'Unknown'}
- Brand Voice: ${brandKit.brand_voice || 'Professional'}
- Target Audience: ${brandKit.target_audience || 'General'}
- Brand Values: ${JSON.stringify(brandKit.brand_values || [])}
- Brand Colors: ${JSON.stringify(brandKit.brand_colors || {})}
`;
      }

      // Generate the main blog content with all required elements
      const blogPrompt = `Role: You are an expert content & marketing copywriter and AI image art director.

Input:
– BrandKit Data (fetched from DB using UUID):
– Company name, tone of voice, brand colors, target audience, products/services, keywords, etc.

Task:
Create a complete, SEO-friendly blog post based on the BrandKit information and the provided topic.

Break the blog post into clear sections with subheadings.

For each section, also generate a separate image prompt for an AI image generator.

The blog post should reflect the brand's tone, style, and target audience.

Provide 3–4 additional blog post suggestions or related topics the user could generate next.

Output Structure Requirements:
- Title (SEO optimized)
- Subtitle / Hook
- Author / Byline
- Body paragraphs with proper formatting
- Subheadings (## format)
- Lists / Bullet points / Tables
- Call-to-Action (CTA)
- Hashtags / Keywords
- Meta Description
- Suggested Image Captions
- Categories / Tags

Style Requirements:
– Friendly yet professional tone
– 600–800 words total
– Optimized with relevant keywords
– Uses brand colors or theme references where helpful (in image prompts)
– NO placeholder text like [Product/Service] or [Target Audience] - use actual content
– Write complete, engaging content that provides real value

Image Prompt Rules:
– Make each prompt clear, descriptive, and in one sentence.
– Include style (photo, illustration, flat design, 3D render), mood (cozy, modern, energetic), and brand colors if relevant.
– Start with: "Generate an image of…"
– Be specific about visual elements, composition, and brand integration

Goal:
Output a complete blog post + image prompts ready to render on the frontend automatically, based on the UUID's BrandKit data.

IMPORTANT: You must respond with ONLY a valid JSON object. Do not include any markdown formatting, code blocks, or additional text. The response must be parseable JSON.

Return a JSON object with this exact structure:
{
  "title": "SEO-optimized, engaging title (60 characters max)",
  "subtitle": "Compelling subtitle or hook (120 characters max)",
  "author": "Author name or byline",
  "meta_description": "SEO meta description (150-160 characters)",
  "body": "Complete blog content with proper paragraphs, subheadings (using ##), bullet points, and formatting. NO placeholder text - write actual content.",
  "subheadings": ["List of all subheadings used in the content"],
  "cta": "Compelling call-to-action text",
  "hashtags": ["#relevant", "#hashtags", "#for", "#social", "#media"],
  "keywords": ["primary", "secondary", "keywords", "for", "seo"],
  "sections": [
    {
      "heading": "Section heading",
      "content": "Complete section content with real information, examples, and actionable insights. NO placeholder text.",
      "image_prompt": "Generate an image of [detailed, vivid description with style, mood, and brand colors]"
    }
  ],
  "word_count": "Approximate word count",
  "reading_time": "Estimated reading time in minutes",
  "additional_topics": [
    "Related topic suggestion 1",
    "Related topic suggestion 2", 
    "Related topic suggestion 3",
    "Related topic suggestion 4"
  ]
}

Remember: 
- Return ONLY the JSON object, no other text or formatting
- Write complete, engaging content that provides real value
- NO placeholder text like [Product/Service] or [Target Audience]
- Use actual brand information and create meaningful content
- Make content actionable and informative`;

      const blogContent = await this.core.generateContent(blogPrompt, {
        ...options,
        maxOutputTokens: 4000,
        temperature: 0.7
      });
      
      // Parse the JSON response
      try {
        // Extract JSON from the response if it's wrapped in markdown
        let jsonContent = blogContent.trim();
        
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
        
        const parsedContent = JSON.parse(jsonContent);
        return parsedContent;
      } catch (parseError) {
        console.error('Error parsing Gemini blog content JSON:', parseError);
        console.log('Falling back to structured text parsing...');
        // Fallback to structured text parsing
        return this.parser.parseStructuredBlogContent(blogContent);
      }
    } catch (error) {
      console.error('Error generating comprehensive blog with Gemini:', error);
      throw error;
    }
  }

  // Generate topic suggestions based on brandkit
  async generateTopicSuggestions(brandKit, count = 4) {
    try {
      // Build brand context from brand kit
      let brandContext = '';
      if (brandKit) {
        brandContext = `
Brand Information:
- Brand Name: ${brandKit.name || brandKit.brand_name || 'Unknown'}
- Brand Voice: ${brandKit.brand_voice || 'Professional'}
- Target Audience: ${brandKit.target_audience || 'General'}
- Industry: ${brandKit.industry || brandKit.brand_industry || 'General'}
- Brand Values: ${JSON.stringify(brandKit.brand_values || brandKit.key_values || [])}
- Brand Colors: ${JSON.stringify(brandKit.brand_colors || {})}
`;
      }

      const topicPrompt = `Based on the following brand information, generate ${count} engaging blog post topic suggestions that would resonate with this brand's audience and align with their industry.

${brandContext}

Requirements:
- Topics should be relevant to the brand's industry and target audience
- Each topic should be engaging and SEO-friendly
- Topics should reflect the brand's voice and values
- Make topics specific and actionable
- Avoid generic topics - be creative and brand-specific

IMPORTANT: You must respond with ONLY a valid JSON array. Do not include any markdown formatting, code blocks, or additional text.

Return a JSON array with this exact structure:
[
  {
    "title": "Engaging topic title 1",
    "description": "Brief description of what this topic covers",
    "keywords": ["keyword1", "keyword2", "keyword3"]
  },
  {
    "title": "Engaging topic title 2", 
    "description": "Brief description of what this topic covers",
    "keywords": ["keyword1", "keyword2", "keyword3"]
  }
]

Remember: Return ONLY the JSON array, no other text or formatting.`;

      const topicContent = await this.core.generateContent(topicPrompt, {
        maxOutputTokens: 1000,
        temperature: 0.8
      });
      
      // Parse the JSON response
      try {
        let jsonContent = topicContent.trim();
        
        // Remove markdown code blocks if present
        if (jsonContent.includes('```json')) {
          const jsonMatch = jsonContent.match(/```json\s*\n?([\s\S]*?)\n?\s*```/);
          if (jsonMatch) {
            jsonContent = jsonMatch[1].trim();
          }
        }
        
        // Remove any leading/trailing text that's not JSON
        const jsonStart = jsonContent.indexOf('[');
        const jsonEnd = jsonContent.lastIndexOf(']') + 1;
        if (jsonStart !== -1 && jsonEnd > jsonStart) {
          jsonContent = jsonContent.substring(jsonStart, jsonEnd);
        }
        
        const parsedTopics = JSON.parse(jsonContent);
        return parsedTopics;
      } catch (parseError) {
        console.error('Error parsing topic suggestions JSON:', parseError);
        // Fallback to basic topics
        return [
          {
            title: "How to Improve Your Business Strategy",
            description: "A comprehensive guide to enhancing your business approach",
            keywords: ["business", "strategy", "improvement"]
          },
          {
            title: "Best Practices for Customer Engagement",
            description: "Learn effective ways to connect with your customers",
            keywords: ["customer", "engagement", "best practices"]
          },
          {
            title: "Innovation in Your Industry",
            description: "Explore the latest trends and innovations",
            keywords: ["innovation", "trends", "industry"]
          },
          {
            title: "Building a Strong Brand Identity",
            description: "Essential steps to create a memorable brand",
            keywords: ["brand", "identity", "marketing"]
          }
        ];
      }
    } catch (error) {
      console.error('Error generating topic suggestions with Gemini:', error);
      throw error;
    }
  }

}
