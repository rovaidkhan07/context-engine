import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/organisms/layout/card';
import { Button } from './ui/atoms/buttons/button';
import { Badge } from './ui/atoms/displays/badge';
import { Trash2, Palette, Users, Building, Download } from 'lucide-react';
import { Alert, AlertDescription } from './ui/atoms/feedback/alert';
import { AlertCircle } from 'lucide-react';

interface Brandkit {
  id: string;
  name?: string;
  brand_name?: string;
  description?: string;
  brand_description?: string;
  tone?: string;
  brand_tone?: string;
  targetAudience?: string;
  brand_target_audience?: string;
  industry?: string;
  brand_industry?: string;
  keyValues?: string[];
  brand_key_values?: string[];
  createdAt?: string;
  created_at?: string;
}


// Helper functions to safely access brandkit properties
const getBrandkitName = (brandkit: Brandkit) => brandkit.name || brandkit.brand_name || 'Unnamed';
const getBrandkitDescription = (brandkit: Brandkit) => brandkit.description || brandkit.brand_description || '';
const getBrandkitTone = (brandkit: Brandkit) => brandkit.tone || brandkit.brand_tone || '';
const getBrandkitTargetAudience = (brandkit: Brandkit) => brandkit.targetAudience || brandkit.brand_target_audience || '';
const getBrandkitIndustry = (brandkit: Brandkit) => brandkit.industry || brandkit.brand_industry || '';
const getBrandkitKeyValues = (brandkit: Brandkit) => brandkit.keyValues || brandkit.brand_key_values || [];
const getBrandkitCreatedAt = (brandkit: Brandkit) => brandkit.createdAt || brandkit.created_at || new Date().toISOString();

export function BrandkitManager() {
  const [brandkits, setBrandkits] = useState<Brandkit[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Using Cloudflare D1 API
  const apiBase = 'http://localhost:8787/api';

  useEffect(() => {
    fetchBrandkits();
  }, []);

  const fetchBrandkits = async () => {
    setIsLoading(true);
    setError(null);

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
        setBrandkits(data.data || []);
      } else {
        throw new Error(data.error || 'Failed to fetch brandkits');
      }
    } catch (err) {
      console.error('Error fetching brandkits:', err);
      setError('Failed to fetch brandkits. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };


  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this brandkit?')) return;

    try {
      const response = await fetch(`${apiBase}/brandkits/${id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      if (data.success) {
        setSuccess('Brandkit deleted successfully!');
        fetchBrandkits();
      } else {
        throw new Error(data.error || 'Failed to delete brandkit');
      }
    } catch (err) {
      console.error('Error deleting brandkit:', err);
      setError(`Failed to delete brandkit: ${err.message || 'Network error'}`);
    }
  };


  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Brandkits</h2>
          <p className="text-gray-600">View your existing brand guidelines and voice</p>
        </div>
        <Button 
          onClick={fetchBrandkits} 
          variant="outline" 
          className="flex items-center gap-2"
          disabled={isLoading}
        >
          <Download className="h-4 w-4" />
          {isLoading ? 'Refreshing...' : 'Refresh'}
        </Button>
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

      {/* Brandkits Grid */}
      {isLoading ? (
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading brandkits...</p>
        </div>
      ) : brandkits.length === 0 ? (
        <Card>
          <CardContent className="text-center py-8">
            <Palette className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No Brandkits Found</h3>
            <p className="text-gray-600 mb-4">
              No brandkits are available in the database. Please add brandkits through your backend system.
            </p>
            <Button onClick={fetchBrandkits} variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {brandkits.map((brandkit) => (
            <Card key={brandkit.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{getBrandkitName(brandkit)}</CardTitle>
                    <CardDescription className="mt-1">
                      {getBrandkitIndustry(brandkit)} • {getBrandkitTone(brandkit)}
                    </CardDescription>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(brandkit.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                  {getBrandkitDescription(brandkit)}
                </p>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-600">{getBrandkitTargetAudience(brandkit)}</span>
                  </div>
                  
                  {brandkit.keyValues && brandkit.keyValues.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {brandkit.keyValues.slice(0, 3).map((value, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {value}
                        </Badge>
                      ))}
                      {brandkit.keyValues.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{brandkit.keyValues.length - 3} more
                        </Badge>
                      )}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

