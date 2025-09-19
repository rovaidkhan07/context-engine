// Blog Fallback Controller
// Handles fallback content generation when AI services fail

import { BaseController } from '../shared/baseController.js';

export class BlogFallbackController extends BaseController {
  constructor(env) {
    super(env);
  }

  // Fallback blog generation
  generateFallbackBlog(prompt) {
    const promptLower = prompt.toLowerCase();
    const promptWords = prompt.toLowerCase().split(' ').filter(word => word.length > 2);
    const content = this.generateFallbackContent(prompt);
    
    return {
      title: `The Complete Guide to ${prompt}`,
      subtitle: `A comprehensive guide to ${promptLower}`,
      author: 'AI Writer',
      body: content,
      meta_description: `Learn about ${promptLower} with our comprehensive guide. Discover key insights, best practices, and actionable tips.`,
      word_count: this.countWords(content),
      reading_time: `${Math.ceil(this.countWords(content) / 200)} min read`,
      subheadings: ['Introduction', 'Key Benefits', 'Best Practices'],
      cta: `Ready to learn more about ${promptLower}? Explore our comprehensive resources and take your knowledge to the next level!`,
      hashtags: [...promptWords.slice(0, 3).map(word => `#${word}`), '#Guide', '#Tips'],
      keywords: [...promptWords.slice(0, 5), 'guide', 'tutorial', 'tips'],
      sections: this.generateFallbackSections(prompt),
      created_at: new Date().toISOString()
    };
  }

  // Generate fallback content
  generateFallbackContent(prompt) {
    const promptLower = prompt.toLowerCase();
    return `# The Complete Guide to ${prompt}

## Introduction

In today's rapidly evolving digital landscape, ${promptLower} has become increasingly important for businesses and individuals alike. This comprehensive guide will explore the key aspects, benefits, and best practices that you need to know about ${promptLower}.

Whether you're a beginner looking to understand the fundamentals or an experienced professional seeking to enhance your knowledge, this guide provides valuable insights into ${promptLower} and its practical applications.

## Key Benefits

Understanding ${promptLower} offers numerous advantages that can transform your approach and results:

- **Improved Efficiency**: Streamline your processes and achieve better results with ${promptLower}
- **Cost Reduction**: Save time and resources through optimized approaches to ${promptLower}
- **Better Outcomes**: Make informed decisions based on proven strategies in ${promptLower}
- **Competitive Advantage**: Stay ahead of the curve in your industry with ${promptLower}
- **Enhanced Knowledge**: Build expertise in ${promptLower} that sets you apart

## Best Practices

To get the most out of ${promptLower}, consider these essential practices:

1. **Start with Research**: Understand the fundamentals of ${promptLower} before diving in
2. **Set Clear Goals**: Define what you want to achieve with ${promptLower}
3. **Measure Progress**: Track your results and adjust your ${promptLower} strategies as needed
4. **Stay Updated**: Keep learning about new developments and trends in ${promptLower}
5. **Practice Regularly**: Consistent application of ${promptLower} principles leads to mastery

## Conclusion

${prompt} represents a significant opportunity for growth and improvement. By following the guidelines outlined in this guide, you'll be well-equipped to succeed in this important area.

Remember, success with ${promptLower} comes from consistent effort and continuous learning. Start implementing these strategies today and watch your results improve over time.

Ready to take your ${promptLower} knowledge to the next level? Apply these insights and see the difference they can make in your professional journey.`;
  }

  // Generate fallback sections
  generateFallbackSections(prompt) {
    return [
      {
        heading: 'Introduction',
        content: `In today's rapidly evolving digital landscape, ${prompt.toLowerCase()} has become increasingly important for businesses and individuals alike.`,
        image_prompt: `Create an engaging image representing ${prompt.toLowerCase()} with modern, professional design`
      },
      {
        heading: 'Key Benefits',
        content: `Understanding ${prompt.toLowerCase()} offers numerous advantages that can transform your approach and results.`,
        image_prompt: `Create a benefits diagram showing the advantages of ${prompt.toLowerCase()}`
      },
      {
        heading: 'Best Practices',
        content: `To get the most out of ${prompt.toLowerCase()}, follow these proven strategies and approaches.`,
        image_prompt: `Create a professional infographic about best practices for ${prompt.toLowerCase()}`
      }
    ];
  }
}
