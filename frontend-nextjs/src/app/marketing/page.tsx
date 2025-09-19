import Link from 'next/link';
import { Button } from '../../components/ui/atoms/buttons/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/organisms/layout/card';
import { Sparkles, Palette, BookOpen, Zap, BarChart3, CheckCircle } from 'lucide-react';

export default function MarketingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 py-20 overflow-hidden">
        <div className="container relative">
          <div className="text-center max-w-5xl mx-auto">
            <div className="inline-flex items-center space-x-2 bg-white bg-opacity-20 backdrop-blur-sm rounded-full px-4 py-2 mb-8">
              <Sparkles className="h-4 w-4 text-white" />
              <span className="text-sm font-medium text-white">AI-Powered Content Creation</span>
            </div>
            
            <h1 className="text-6xl font-bold text-white mb-6 leading-tight">
              Create Amazing Content
              <span className="block bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                in Minutes
              </span>
            </h1>
            
            <p className="text-xl text-blue-100 mb-12 text-balance max-w-3xl mx-auto leading-relaxed">
              Transform your ideas into engaging blog posts using AI and your brand kit. 
              Generate content that resonates with your audience and drives results.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link href="/">
                <Button size="lg" className="w-full sm:w-auto bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-4">
                  <Sparkles className="mr-2 h-6 w-6" />
                  Start Creating
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 py-4">
                Learn More
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">10K+</div>
                <div className="text-blue-200">Blogs Generated</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">500+</div>
                <div className="text-blue-200">Happy Users</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">95%</div>
                <div className="text-blue-200">Success Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Powerful Features to Boost Your Content
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Leverage AI to create high-quality, engaging content tailored to your brand.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <CardContent>
                <BookOpen className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <CardTitle className="text-xl font-semibold text-gray-900 mb-2">AI Blog Generation</CardTitle>
                <CardDescription className="text-gray-700">
                  Generate full-length blog posts from a simple prompt, complete with sections and images.
                </CardDescription>
              </CardContent>
            </Card>
            
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <CardContent>
                <Palette className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <CardTitle className="text-xl font-semibold text-gray-900 mb-2">Brand Kit Integration</CardTitle>
                <CardDescription className="text-gray-700">
                  Ensure brand consistency by using your predefined brand kits for all content.
                </CardDescription>
              </CardContent>
            </Card>
            
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <CardContent>
                <Zap className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <CardTitle className="text-xl font-semibold text-gray-900 mb-2">Fast & Efficient</CardTitle>
                <CardDescription className="text-gray-700">
                  Generate content in minutes, saving you time and resources.
                </CardDescription>
              </CardContent>
            </Card>
            
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <CardContent>
                <BarChart3 className="h-12 w-12 text-red-600 mx-auto mb-4" />
                <CardTitle className="text-xl font-semibold text-gray-900 mb-2">SEO Optimization</CardTitle>
                <CardDescription className="text-gray-700">
                  Create content that ranks higher with built-in SEO suggestions and keyword integration.
                </CardDescription>
              </CardContent>
            </Card>
            
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <CardContent>
                <CheckCircle className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                <CardTitle className="text-xl font-semibold text-gray-900 mb-2">Quality Content</CardTitle>
                <CardDescription className="text-gray-700">
                  Produce high-quality, engaging, and unique content every time.
                </CardDescription>
              </CardContent>
            </Card>
            
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <CardContent>
                <BookOpen className="h-12 w-12 text-teal-600 mx-auto mb-4" />
                <CardTitle className="text-xl font-semibold text-gray-900 mb-2">Content Management</CardTitle>
                <CardDescription className="text-gray-700">
                  Manage all your generated content in one centralized dashboard.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 py-20 text-white text-center">
        <div className="container max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Content Strategy?</h2>
          <p className="text-xl mb-12">
            Join thousands of marketers and businesses using AI CMO Platform to create compelling content effortlessly.
          </p>
          <Link href="/">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-4">
              <Sparkles className="mr-2 h-6 w-6" />
              Get Started Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
