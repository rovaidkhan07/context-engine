// DeepInfra Core Service
// Handles core image generation functionality

export class DeepInfraCoreService {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.baseUrl = 'https://api.deepinfra.com/v1';
    this.fluxEndpoint = 'https://api.deepinfra.com/v1/inference/black-forest-labs/FLUX-1-schnell';
  }

  // Generate image from text prompt
  async generateImage(prompt, options = {}) {
    try {
      if (!this.apiKey) {
        throw new Error('DeepInfra API key not configured. Please set DEEPINFRA_API_KEY in your environment variables.');
      }

      const requestBody = {
        prompt: prompt,
        width: options.width || 1024,
        height: options.height || 1024,
        num_inference_steps: options.steps || 20,
        guidance_scale: options.guidance_scale || 7.5,
        num_images: options.num_images || 1,
        ...options
      };

      const response = await fetch(this.fluxEndpoint, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody)
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('DeepInfra API Error Response:', errorText);
        throw new Error(`DeepInfra API error: ${response.status} ${response.statusText} - ${errorText}`);
      }

      const data = await response.json();
      
      // Handle FLUX-1.1-pro API response format
      if (data.image_url) {
        // FLUX-1.1-pro returns image_url directly
        return {
          data: [{
            url: data.image_url,
            revised_prompt: data.revised_prompt || prompt
          }],
          usage: data.inference_status ? {
            total_tokens: 0,
            prompt_tokens: 0,
            completion_tokens: 0
          } : undefined
        };
      } else if (data.images && data.images.length > 0) {
        // FLUX-1-dev/schnell returns images array with base64 data URLs
        return {
          data: data.images.map((imageData, index) => ({
            url: imageData, // This is already a data URL
            revised_prompt: data.revised_prompt || prompt
          })),
          usage: data.inference_status ? {
            total_tokens: 0,
            prompt_tokens: 0,
            completion_tokens: 0
          } : undefined
        };
      } else if (data.data && data.data[0] && data.data[0].url) {
        // OpenAI-compatible format
        return data;
      } else {
        // Fallback for other formats
        return data;
      }
    } catch (error) {
      console.error('Error generating image with DeepInfra:', error);
      throw error;
    }
  }
}
