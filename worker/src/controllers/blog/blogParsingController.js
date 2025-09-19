// Blog Parsing Controller
// Handles content parsing and extraction utilities

import { BaseController } from '../shared/baseController.js';

export class BlogParsingController extends BaseController {
  constructor(env) {
    super(env);
  }

  // Parse blog data from string or object
  parseBlogData(blogData) {
    try {
      let jsonContent = blogData;
      if (blogData.includes('```json')) {
        const jsonMatch = blogData.match(/```json\n([\s\S]*?)\n```/);
        if (jsonMatch) jsonContent = jsonMatch[1];
      }
      return JSON.parse(jsonContent);
    } catch (error) {
      console.error('Error parsing blog data:', error);
      return this.extractFromMarkdown(blogData);
    }
  }

  // Extract content from markdown
  extractFromMarkdown(content) {
    const sections = [];
    const lines = content.split('\n');
    let currentSection = null;
    
    for (const line of lines) {
      if (line.match(/^#{2,}\s+/)) {
        if (currentSection) sections.push(currentSection);
        const heading = line.replace(/^#{2,}\s+/, '').trim();
        currentSection = { heading, content: '', image_prompt: `Create an engaging image for the section: "${heading}". Make it professional and visually appealing.` };
      } else if (currentSection && line.trim()) {
        currentSection.content += line + '\n';
      }
    }
    
    if (currentSection) sections.push(currentSection);
    
    return {
      title: this.extractTitle(content),
      subtitle: '',
      author: 'AI Writer',
      body: content,
      sections: sections
    };
  }

  // Extract title from content
  extractTitle(content) {
    const lines = content.split('\n');
    for (const line of lines) {
      if (line.match(/^#\s+/)) return line.replace(/^#\s+/, '').trim();
      if (line.match(/^##\s+/)) return line.replace(/^##\s+/, '').trim();
    }
    return 'Generated Blog Post';
  }
}
