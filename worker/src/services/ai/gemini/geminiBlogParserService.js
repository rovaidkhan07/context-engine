// Gemini Blog Parser Service
// Handles blog content parsing and formatting

export class GeminiBlogParserService {
  // Fallback method to parse structured blog content from markdown
  parseStructuredBlogContent(content) {
    const lines = content.split('\n');
    const sections = [];
    let currentSection = null;
    
    for (const line of lines) {
      if (line.match(/^#{2,}\s+/)) {
        if (currentSection) {
          sections.push(currentSection);
        }
        currentSection = {
          heading: line.replace(/^#{2,}\s+/, '').trim(),
          content: '',
          image_prompt: `Create an engaging image for the section: "${line.replace(/^#{2,}\s+/, '').trim()}". Make it professional and visually appealing.`
        };
      } else if (currentSection) {
        currentSection.content += line + '\n';
      }
    }
    
    if (currentSection) {
      sections.push(currentSection);
    }
    
    return {
      title: this.extractTitle(content),
      subtitle: '',
      author: 'AI Writer',
      meta_description: `Learn about ${this.extractTitle(content).toLowerCase()}`,
      body: content,
      subheadings: sections.map(s => s.heading),
      cta: 'Ready to learn more? Explore our other articles!',
      hashtags: ['#AI', '#Blog', '#Content'],
      keywords: ['guide', 'tutorial', 'tips'],
      sections: sections,
      word_count: 'Approx. 800 words',
      reading_time: '5 minutes'
    };
  }

  // Extract title from content
  extractTitle(content) {
    const lines = content.split('\n');
    for (const line of lines) {
      if (line.match(/^#\s+/)) {
        return line.replace(/^#\s+/, '').trim();
      }
      if (line.match(/^##\s+/)) {
        return line.replace(/^##\s+/, '').trim();
      }
    }
    return 'Generated Blog Post';
  }
}
