import { supabase } from '@/integrations/supabase/client';

export interface DownloadOption {
  quality: string;
  format: string;
  label: string;
}

export interface VideoAnalysis {
  success: boolean;
  platform?: string;
  videoId?: string;
  url?: string;
  qualityInfo?: string;
  downloadOptions?: DownloadOption[];
  message?: string;
  nextSteps?: string[];
  error?: string;
  supportedPlatforms?: string[];
}

export const videoDownloadApi = {
  async analyze(url: string): Promise<VideoAnalysis> {
    try {
      const { data, error } = await supabase.functions.invoke('video-download', {
        body: { url, action: 'analyze' },
      });

      if (error) {
        console.error('Edge function error:', error);
        return { success: false, error: error.message };
      }

      return data;
    } catch (err) {
      console.error('API error:', err);
      return { 
        success: false, 
        error: err instanceof Error ? err.message : 'Failed to analyze video' 
      };
    }
  },

  async download(url: string, quality?: string): Promise<VideoAnalysis> {
    try {
      const { data, error } = await supabase.functions.invoke('video-download', {
        body: { url, action: 'download', quality },
      });

      if (error) {
        console.error('Edge function error:', error);
        return { success: false, error: error.message };
      }

      return data;
    } catch (err) {
      console.error('API error:', err);
      return { 
        success: false, 
        error: err instanceof Error ? err.message : 'Failed to process download' 
      };
    }
  },
};