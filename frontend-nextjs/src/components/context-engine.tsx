import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/organisms/layout/card';
import { Button } from './ui/atoms/buttons/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/molecules/data/select';
import { Textarea } from './ui/atoms/inputs/textarea';
import { Input } from './ui/atoms/inputs/input';
import { Label } from './ui/molecules/forms/label';
import { Badge } from './ui/atoms/displays/badge';
import { Separator } from './ui/atoms/displays/separator';
import { ScrollArea } from './ui/organisms/data-display/scroll-area';
import { AlertCircle, BookOpen, Lightbulb, Plus, Save, Send, Sparkles } from 'lucide-react';
import { Alert, AlertDescription } from './ui/atoms/feedback/alert';

interface Brandkit {
  id: string;
  brand_name: string;
  brand_description: string;
  brand_tone: string;
  target_audience: string;
  industry: string;
  key_values: string[];
  created_at: string;
}

interface BlogPost {
  id?: string;
  title: string;
  subtitle?: string;
  author?: string;
  content: string;
  brandkitId: string;
  status: 'draft' | 'published';
  createdAt: string;
  updatedAt?: string;
  meta_description?: string;
  cta?: string;
  hashtags?: string[];
  keywords?: string[];
  word_count?: number;
  reading_time?: number;
  sections?: Array<{
    heading: string;
    content: string;
    image_prompt?: string;
    image?: {
      url: string;
      alt_text: string;
      caption: string;
    };
  }>;
}

interface Suggestion {
  id: number;
  title: string;
  description: string;
  content: string;
}

interface TopicSuggestion {
  title: string;
  description: string;
  keywords: string[];
}

export function ContextEngine() {
  const [brandkits, setBrandkits] = useState<Brandkit[]>([]);
  const [selectedBrandkit, setSelectedBrandkit] = useState<string>('');
  const [blogPost, setBlogPost] = useState<BlogPost | null>(null);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [topicSuggestions, setTopicSuggestions] = useState<TopicSuggestion[]>([]);
  const [topic, setTopic] = useState('');
  const [keywords, setKeywords] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoadingTopics, setIsLoadingTopics] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Using Cloudflare D1 API
  const apiBase = 'http://localhost:8787/api';

  useEffect(() => {
    fetchBrandkits();
  }, []);

  const fetchBrandkits = async () => {
    try {
      const response = await fetch(`${apiBase}/brandkits`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      if (data.success) {
        console.log('Fetched brandkits:', data.data); // Debug log
        setBrandkits(data.data || []);
      } else {
        throw new Error(data.error || 'Failed to fetch brandkits');
      }
    } catch (err) {
      console.error('Error fetching brandkits:', err);
      setError('Failed to fetch brandkits. Please try again.');
    }
  };

  const fetchTopicSuggestions = async () => {
    if (!selectedBrandkit) {
      setError('Please select a brandkit first');
      return;
    }

    console.log('Selected brandkit ID:', selectedBrandkit); // Debug log
    setIsLoadingTopics(true);
    setError(null);

    try {
      const response = await fetch(`${apiBase}/content/topic-suggestions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          brandKitId: selectedBrandkit,
          count: 4
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      if (data.success) {
        setTopicSuggestions(data.data || []);
        setSuccess('Topic suggestions generated successfully!');
      } else {
        throw new Error(data.error || 'Failed to generate topic suggestions');
      }
    } catch (err) {
      console.error('Error generating topic suggestions:', err);
      setError(`Failed to generate topic suggestions: ${err.message || 'Network error'}`);
    } finally {
      setIsLoadingTopics(false);
    }
  };

  const generateBlogPost = async () => {
    if (!selectedBrandkit || !topic.trim()) {
      setError('Please select a brandkit and enter a topic');
      return;
    }

    setIsGenerating(true);
    setError(null);
    setSuccess(null);

    try {
      const selectedBrandkitData = brandkits.find(bk => bk.id === selectedBrandkit);
      if (!selectedBrandkitData) {
        throw new Error('Selected brandkit not found');
      }

      const response = await fetch(`${apiBase}/content/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: topic,
          brandKitId: selectedBrandkit,
          userId: 'default-user', // Replace with actual user ID
          options: {
            generateImages: true,
            tone: selectedBrandkitData.brand_tone,
            wordCount: 1000,
            keywords: keywords.split(',').map(k => k.trim()).filter(k => k)
          }
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log('Response data:', data); // Debug log
      
      if (data.success && data.data) {
        setBlogPost({
          id: data.data.blog_id || data.data.id,
          title: data.data.title,
          subtitle: data.data.subtitle,
          author: data.data.author,
          content: data.data.body || data.data.content,
          brandkitId: selectedBrandkit,
          status: 'draft',
          createdAt: new Date().toISOString(),
          meta_description: data.data.meta_description,
          cta: data.data.cta,
          hashtags: data.data.hashtags,
          keywords: data.data.keywords,
          word_count: data.data.word_count,
          reading_time: data.data.reading_time,
          sections: data.data.sections || []
        });

        // Generate suggestions
        generateSuggestions(data.data.body || data.data.content, data.data.additional_topics || []);
        setSuccess('Blog post generated successfully!');
      } else {
        throw new Error(data.error || data.message || 'Failed to generate blog post');
      }
    } catch (err) {
      console.error('Error generating blog post:', err);
      setError(`Failed to generate blog post: ${err.message || 'Network error'}`);
    } finally {
      setIsGenerating(false);
    }
  };

  const generateSuggestions = async (content: string, additionalTopics: string[] = []) => {
    // Create suggestions from additional topics if available
    const topicSuggestions: Suggestion[] = additionalTopics.map((topic, index) => ({
      id: index + 1,
      title: `Write About: ${topic}`,
      description: `Generate a new blog post about this related topic`,
      content: `This would be a great follow-up topic to explore: "${topic}". Consider creating a detailed blog post that expands on this theme and provides value to your audience.`
    }));

    // Add some general content improvement suggestions
    const generalSuggestions: Suggestion[] = [
      {
        id: topicSuggestions.length + 1,
        title: "Add Statistics",
        description: "Include relevant statistics to support your points",
        content: "According to recent studies, 85% of businesses report increased engagement when using data-driven content."
      },
      {
        id: topicSuggestions.length + 2,
        title: "Include Call-to-Action",
        description: "Add a compelling call-to-action to encourage reader engagement",
        content: "Ready to transform your business? Contact us today for a free consultation and discover how we can help you achieve your goals."
      }
    ];

    setSuggestions([...topicSuggestions, ...generalSuggestions]);
  };

  const selectTopicSuggestion = (topicSuggestion: TopicSuggestion) => {
    setTopic(topicSuggestion.title);
    setKeywords(topicSuggestion.keywords.join(', '));
    setSuccess(`Selected topic: ${topicSuggestion.title}`);
  };

  const addSuggestion = (suggestion: Suggestion) => {
    if (!blogPost) return;

    const updatedContent = blogPost.content + '\n\n' + suggestion.content;
    setBlogPost({
      ...blogPost,
      content: updatedContent
    });

    // Remove the suggestion from the list
    setSuggestions(prev => prev.filter(s => s.id !== suggestion.id));
  };

  const saveBlogPost = async () => {
    if (!blogPost) return;

    setIsSaving(true);
    setError(null);

    try {
      const response = await fetch(`${apiBase}/content${blogPost.id ? `/${blogPost.id}` : ''}`, {
        method: blogPost.id ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: blogPost.title,
          content: blogPost.content,
          brandkit_id: blogPost.brandkitId,
          status: blogPost.status,
          user_id: 'default-user'
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      if (data.success) {
        setSuccess('Blog post saved successfully!');
        if (data.data && data.data.id) {
          setBlogPost({ ...blogPost, id: data.data.id });
        }
      } else {
        throw new Error(data.error || 'Failed to save blog post');
      }
    } catch (err) {
      console.error('Error saving blog post:', err);
      setError(`Failed to save blog post: ${err.message || 'Network error'}`);
    } finally {
      setIsSaving(false);
    }
  };

  const publishBlogPost = async () => {
    if (!blogPost) return;

    setIsSaving(true);
    setError(null);

    try {
      const response = await fetch(`${apiBase}/content${blogPost.id ? `/${blogPost.id}` : ''}`, {
        method: blogPost.id ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: blogPost.title,
          content: blogPost.content,
          brandkit_id: blogPost.brandkitId,
          status: 'published',
          user_id: 'default-user'
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      if (data.success) {
        setBlogPost({ ...blogPost, status: 'published' });
        setSuccess('Blog post published successfully!');
        if (data.data && data.data.id) {
          setBlogPost({ ...blogPost, id: data.data.id, status: 'published' });
        }
      } else {
        throw new Error(data.error || 'Failed to publish blog post');
      }
    } catch (err) {
      console.error('Error publishing blog post:', err);
      setError(`Failed to publish blog post: ${err.message || 'Network error'}`);
    } finally {
      setIsSaving(false);
    }
  };

  const selectedBrandkitData = brandkits.find(bk => bk.id === selectedBrandkit);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Context Engine</h2>
        <p className="text-gray-600">Generate AI-powered blog posts using your brand guidelines</p>
      </div>

      {/* Alerts */}
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {success && (
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{success}</AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Controls */}
        <div className="space-y-6">
          {/* Brandkit Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Select Brandkit
              </CardTitle>
              <CardDescription>
                Choose a brandkit to guide your content generation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="brandkit">Brandkit</Label>
                  <Select value={selectedBrandkit} onValueChange={setSelectedBrandkit}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a brandkit" />
                    </SelectTrigger>
                    <SelectContent>
                      {brandkits.map((brandkit) => (
                        <SelectItem key={brandkit.id} value={brandkit.id}>
                          {brandkit.brand_name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {selectedBrandkitData && (
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <h4 className="font-medium text-sm text-gray-900 mb-2">
                      {selectedBrandkitData.brand_name}
                    </h4>
                    <p className="text-xs text-gray-600 mb-2">
                      {selectedBrandkitData.brand_description}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      <Badge variant="secondary" className="text-xs">
                        {selectedBrandkitData.brand_tone}
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        {selectedBrandkitData.industry}
                      </Badge>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Topic Suggestions */}
          {selectedBrandkit && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5" />
                  AI Topic Suggestions
                </CardTitle>
                <CardDescription>
                  Get AI-generated topic ideas based on your brandkit
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <Button
                    onClick={fetchTopicSuggestions}
                    disabled={isLoadingTopics}
                    variant="outline"
                    className="w-full"
                  >
                    {isLoadingTopics ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 mr-2"></div>
                        Generating...
                      </>
                    ) : (
                      <>
                        <Lightbulb className="h-4 w-4 mr-2" />
                        Generate Topic Ideas
                      </>
                    )}
                  </Button>

                  {topicSuggestions.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="font-medium text-sm text-gray-900">Suggested Topics:</h4>
                      {topicSuggestions.map((suggestion, index) => (
                        <div key={index} className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h5 className="font-medium text-sm text-gray-900 mb-1">
                                {suggestion.title}
                              </h5>
                              <p className="text-xs text-gray-600 mb-2">
                                {suggestion.description}
                              </p>
                              <div className="flex flex-wrap gap-1">
                                {suggestion.keywords.map((keyword, idx) => (
                                  <Badge key={idx} variant="secondary" className="text-xs">
                                    {keyword}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                            <Button
                              onClick={() => selectTopicSuggestion(suggestion)}
                              size="sm"
                              variant="outline"
                              className="ml-2"
                            >
                              Use This
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Content Generation */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5" />
                Generate Content
              </CardTitle>
              <CardDescription>
                Provide a topic and keywords for your blog post
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="topic">Blog Topic *</Label>
                <Textarea
                  id="topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="What do you want to write about?"
                  rows={3}
                />
              </div>

              <div>
                <Label htmlFor="keywords">Keywords (comma-separated)</Label>
                <Input
                  id="keywords"
                  value={keywords}
                  onChange={(e) => setKeywords(e.target.value)}
                  placeholder="keyword1, keyword2, keyword3"
                />
              </div>

              <Button
                onClick={generateBlogPost}
                disabled={!selectedBrandkit || !topic.trim() || isGenerating}
                className="w-full"
              >
                {isGenerating ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4 mr-2" />
                    Generate Blog Post
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Content and Suggestions */}
        <div className="lg:col-span-2 space-y-6">
          {/* Generated Blog Post */}
          {blogPost && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Generated Blog Post</CardTitle>
                  <div className="flex gap-2">
                    <Button
                      onClick={saveBlogPost}
                      disabled={isSaving}
                      variant="outline"
                      size="sm"
                    >
                      <Save className="h-4 w-4 mr-2" />
                      {isSaving ? 'Saving...' : 'Save Draft'}
                    </Button>
                    <Button
                      onClick={publishBlogPost}
                      disabled={isSaving || blogPost.status === 'published'}
                      size="sm"
                    >
                      <Send className="h-4 w-4 mr-2" />
                      {isSaving ? 'Publishing...' : 'Publish'}
                    </Button>
                  </div>
                </div>
                <CardDescription>
                  Status: <Badge variant={blogPost.status === 'published' ? 'default' : 'secondary'}>
                    {blogPost.status}
                  </Badge>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="title">Title</Label>
                    <Input
                      id="title"
                      value={blogPost.title}
                      onChange={(e) => setBlogPost({ ...blogPost, title: e.target.value })}
                      className="font-semibold"
                    />
                  </div>
                  <div>
                    <Label htmlFor="content">Content</Label>
                    {blogPost.sections && blogPost.sections.length > 0 ? (
                      <div className="space-y-8">
                        {/* Blog Header */}
                        <div className="border-b pb-4">
                          <h1 className="text-3xl font-bold text-gray-900 mb-2">
                            {blogPost.title}
                          </h1>
                          {blogPost.subtitle && (
                            <p className="text-xl text-gray-600 mb-4">
                              {blogPost.subtitle}
                            </p>
                          )}
                          {blogPost.author && (
                            <p className="text-sm text-gray-500">
                              By {blogPost.author}
                            </p>
                          )}
                        </div>

                        {/* Blog Sections */}
                        {blogPost.sections.map((section, index) => (
                          <div key={index} className="space-y-4">
                            <h2 className="text-2xl font-semibold text-gray-900 border-b border-gray-200 pb-2">
                              {section.heading}
                            </h2>
                            <div className="prose max-w-none">
                              <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                                {section.content}
                              </div>
                              {section.image && (
                                <div className="my-6">
                                  <img
                                    src={section.image.url}
                                    alt={section.image.alt_text}
                                    className="w-full max-w-3xl rounded-lg shadow-lg mx-auto"
                                    onError={(e) => {
                                      e.currentTarget.style.display = 'none';
                                    }}
                                  />
                                  {section.image.caption && (
                                    <p className="text-sm text-gray-500 mt-3 text-center italic">
                                      {section.image.caption}
                                    </p>
                                  )}
                                </div>
                              )}
                              {section.image_prompt && !section.image && (
                                <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg my-4">
                                  <p className="text-sm text-blue-800">
                                    <strong>🖼️ Image Prompt:</strong> {section.image_prompt}
                                  </p>
                                </div>
                              )}
                            </div>
                          </div>
                        ))}

                        {/* Blog Footer */}
                        <div className="border-t pt-6">
                          {blogPost.cta && (
                            <div className="bg-gray-900 text-white p-6 rounded-lg text-center">
                              <h3 className="text-xl font-semibold mb-2">Ready to Get Started?</h3>
                              <p className="text-gray-200 mb-4">{blogPost.cta}</p>
                              <Button className="bg-white text-gray-900 hover:bg-gray-100">
                                Contact Us Today
                              </Button>
                            </div>
                          )}
                          
                          {blogPost.hashtags && blogPost.hashtags.length > 0 && (
                            <div className="mt-4">
                              <p className="text-sm text-gray-600 mb-2">Tags:</p>
                              <div className="flex flex-wrap gap-2">
                                {blogPost.hashtags.map((tag, idx) => (
                                  <Badge key={idx} variant="secondary" className="text-xs">
                                    {tag}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    ) : (
                      <Textarea
                        id="content"
                        value={blogPost.content}
                        onChange={(e) => setBlogPost({ ...blogPost, content: e.target.value })}
                        rows={15}
                        className="resize-none"
                      />
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* AI Suggestions */}
          {suggestions.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5" />
                  AI Suggestions
                </CardTitle>
                <CardDescription>
                  Enhance your blog post with these AI-generated suggestions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-64">
                  <div className="space-y-3">
                    {suggestions.map((suggestion) => (
                      <div key={suggestion.id} className="p-3 border rounded-lg">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-medium text-sm text-gray-900 mb-1">
                              {suggestion.title}
                            </h4>
                            <p className="text-xs text-gray-600 mb-2">
                              {suggestion.description}
                            </p>
                            <p className="text-xs text-gray-500 italic">
                              "{suggestion.content}"
                            </p>
                          </div>
                          <Button
                            onClick={() => addSuggestion(suggestion)}
                            size="sm"
                            variant="outline"
                            className="ml-2"
                          >
                            <Plus className="h-3 w-3 mr-1" />
                            Add
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

