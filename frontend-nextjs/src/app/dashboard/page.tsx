'use client';

import { useState } from 'react';
import { BrandkitManager } from '../../components/brandkit-manager';
import { ContextEngine } from '../../components/context-engine';
import { Button } from '../../components/ui/atoms/buttons/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/molecules/data/tabs';
import { Badge } from '../../components/ui/atoms/displays/badge';
import { Palette, BookOpen, Sparkles, Wifi, WifiOff } from 'lucide-react';
export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('brandkits');
  
  // Since we're using Cloudflare D1, we don't need Supabase demo mode
  const isDemoMode = false;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <Sparkles className="h-8 w-8 text-blue-600" />
                <h1 className="text-2xl font-bold text-gray-900">AI CMO Platform</h1>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-sm text-gray-500">
                Brand-powered content generation
              </div>
              <Badge variant={isDemoMode ? "secondary" : "default"} className="flex items-center gap-1">
                {isDemoMode ? (
                  <>
                    <WifiOff className="h-3 w-3" />
                    Demo Mode
                  </>
                ) : (
                  <>
                    <Wifi className="h-3 w-3" />
                    Connected
                  </>
                )}
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="max-w-7xl mx-auto px-6">
          <TabsList className="grid w-full max-w-md grid-cols-2 mb-8">
            <TabsTrigger value="brandkits" className="flex items-center gap-2">
              <Palette className="h-4 w-4" />
              Brandkits
            </TabsTrigger>
            <TabsTrigger value="context-engine" className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              Context Engine
            </TabsTrigger>
          </TabsList>

          <TabsContent value="brandkits">
            <BrandkitManager />
          </TabsContent>

          <TabsContent value="context-engine">
            <ContextEngine />
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="mt-16 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Workflow</h3>
              <ol className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="w-5 h-5 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs font-medium">1</span>
                  Create your brand guidelines in Brandkits
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-5 h-5 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs font-medium">2</span>
                  Generate blog posts using Context Engine
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-5 h-5 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs font-medium">3</span>
                  Enhance with AI-powered suggestions
                </li>
              </ol>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Features</h3>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>• Brand-consistent content generation</li>
                <li>• AI-powered writing suggestions</li>
                <li>• Multi-industry support</li>
                <li>• Draft management system</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Getting Started</h3>
              <p className="text-sm text-gray-600 mb-3">
                Start by creating your first brandkit to define your brand&apos;s voice and tone.
              </p>
              {activeTab !== 'brandkits' && (
                <Button 
                  size="sm" 
                  onClick={() => setActiveTab('brandkits')}
                  variant="outline"
                >
                  Create Brandkit
                </Button>
              )}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
