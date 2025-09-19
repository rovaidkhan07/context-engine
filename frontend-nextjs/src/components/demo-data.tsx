import { projectId, publicAnonKey } from '../utils/supabase/info';

export const createDemoBrandkits = async () => {
  const apiBase = `https://${projectId}.supabase.co/functions/v1/make-server-d0523b33`;
  
  const demoBrandkits = [
    {
      name: "TechFlow Solutions",
      description: "A cutting-edge software consultancy helping businesses streamline their digital operations through innovative technology solutions.",
      tone: "Professional",
      targetAudience: "Small to medium business owners and CTOs",
      industry: "Technology",
      keyValues: ["Innovation", "Reliability", "Customer Success", "Efficiency"]
    },
    {
      name: "Green Living Co",
      description: "Sustainable lifestyle brand promoting eco-friendly products and environmental consciousness for modern families.",
      tone: "Friendly",
      targetAudience: "Environmentally conscious families and millennials",
      industry: "E-commerce",
      keyValues: ["Sustainability", "Family-first", "Quality", "Environmental Impact"]
    },
    {
      name: "FinanceWise Academy",
      description: "Educational platform providing financial literacy courses and investment guidance for young professionals.",
      tone: "Educational",
      targetAudience: "Young professionals and college graduates",
      industry: "Finance",
      keyValues: ["Financial Education", "Transparency", "Empowerment", "Growth"]
    }
  ];

  // Demo mode - return demo data without API calls
  if (projectId === 'demo-project' || publicAnonKey === 'demo-key') {
    // Simulate loading delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    return true; // Caller will handle the actual data setting
  }

  try {
    const promises = demoBrandkits.map(async (brandkit) => {
      const response = await fetch(`${apiBase}/brandkits`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`
        },
        body: JSON.stringify(brandkit)
      });
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      
      return response.json();
    });

    await Promise.all(promises);
    return true;
  } catch (error) {
    console.error('Error creating demo brandkits:', error);
    return false;
  }
};

