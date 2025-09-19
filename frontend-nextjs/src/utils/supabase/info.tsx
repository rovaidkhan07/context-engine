// Supabase project configuration
// This file is auto-generated and contains your project's connection details

export const projectId = process.env.NEXT_PUBLIC_SUPABASE_PROJECT_ID || 'demo-project';
export const publicAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'demo-key';

// Fallback for development - using demo URLs
const getSupabaseUrl = () => {
  if (typeof window !== 'undefined') {
    // In browser, try to get from window or use demo URL
    return `https://${projectId}.supabase.co`;
  }
  return `https://${projectId}.supabase.co`;
};

export const supabaseUrl = getSupabaseUrl();