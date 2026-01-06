import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

// Platform detection patterns
const platformPatterns = {
  youtube: /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/,
  tiktok: /(?:tiktok\.com\/@[\w.-]+\/video\/|vm\.tiktok\.com\/)(\d+)/,
  instagram: /instagram\.com\/(?:p|reel|tv)\/([a-zA-Z0-9_-]+)/,
  twitter: /(?:twitter\.com|x\.com)\/\w+\/status\/(\d+)/,
  facebook: /facebook\.com\/(?:watch\/\?v=|[\w.]+\/videos\/)(\d+)/,
  vimeo: /vimeo\.com\/(\d+)/,
  dailymotion: /dailymotion\.com\/video\/([a-zA-Z0-9]+)/,
  twitch: /(?:twitch\.tv\/videos\/|clips\.twitch\.tv\/)([a-zA-Z0-9_-]+)/,
  reddit: /reddit\.com\/r\/\w+\/comments\/([a-zA-Z0-9]+)/,
  pinterest: /pinterest\.com\/pin\/(\d+)/,
}

function detectPlatform(url: string): { platform: string; videoId: string } | null {
  for (const [platform, pattern] of Object.entries(platformPatterns)) {
    const match = url.match(pattern)
    if (match) {
      return { platform, videoId: match[1] }
    }
  }
  return null
}

function formatUrl(url: string): string {
  let formattedUrl = url.trim()
  if (!formattedUrl.startsWith('http://') && !formattedUrl.startsWith('https://')) {
    formattedUrl = `https://${formattedUrl}`
  }
  return formattedUrl
}

Deno.serve(async (req) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    const { url, action } = await req.json()

    if (!url) {
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'URL is required' 
        }),
        { 
          status: 400, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      )
    }

    const formattedUrl = formatUrl(url)
    console.log('Processing URL:', formattedUrl)

    // Detect platform
    const detected = detectPlatform(formattedUrl)
    
    if (!detected) {
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'Unsupported platform or invalid URL. Please check the URL and try again.',
          supportedPlatforms: Object.keys(platformPatterns)
        }),
        { 
          status: 400, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      )
    }

    console.log('Detected platform:', detected.platform, 'Video ID:', detected.videoId)

    // If just detecting/analyzing the URL
    if (action === 'analyze') {
      // Use AI to provide information about the video
      const apiKey = Deno.env.get('LOVABLE_API_KEY')
      
      if (apiKey) {
        try {
          const aiResponse = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${apiKey}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              model: 'google/gemini-2.5-flash',
              messages: [
                {
                  role: 'system',
                  content: 'You are a video analysis assistant. Given a video URL and platform, provide a brief, helpful response about what quality options are typically available for that platform. Keep it concise and user-friendly.'
                },
                {
                  role: 'user',
                  content: `Platform: ${detected.platform}\nVideo ID: ${detected.videoId}\nURL: ${formattedUrl}\n\nProvide available quality options for this platform.`
                }
              ],
              max_tokens: 200
            }),
          })

          if (aiResponse.ok) {
            const aiData = await aiResponse.json()
            const qualityInfo = aiData.choices?.[0]?.message?.content || ''
            
            return new Response(
              JSON.stringify({
                success: true,
                platform: detected.platform,
                videoId: detected.videoId,
                url: formattedUrl,
                qualityInfo,
                downloadOptions: getDownloadOptions(detected.platform)
              }),
              { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
            )
          }
        } catch (aiError) {
          console.error('AI analysis error:', aiError)
        }
      }

      // Fallback without AI
      return new Response(
        JSON.stringify({
          success: true,
          platform: detected.platform,
          videoId: detected.videoId,
          url: formattedUrl,
          downloadOptions: getDownloadOptions(detected.platform)
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // For actual download action
    if (action === 'download') {
      // Note: Actual video extraction requires specialized APIs
      // This demonstrates the architecture - in production you would integrate
      // with services like RapidAPI video downloaders, cobalt.tools, etc.
      
      return new Response(
        JSON.stringify({
          success: true,
          platform: detected.platform,
          videoId: detected.videoId,
          message: 'Video detected successfully! To enable actual downloads, connect a video extraction API.',
          nextSteps: [
            'Connect to a video extraction service (e.g., RapidAPI, cobalt.tools)',
            'Add the API key as a secret',
            'The download will process automatically'
          ],
          downloadOptions: getDownloadOptions(detected.platform)
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Default: just return detected info
    return new Response(
      JSON.stringify({
        success: true,
        platform: detected.platform,
        videoId: detected.videoId,
        url: formattedUrl,
        downloadOptions: getDownloadOptions(detected.platform)
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )

  } catch (error) {
    console.error('Error processing request:', error)
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error instanceof Error ? error.message : 'An unexpected error occurred' 
      }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    )
  }
})

function getDownloadOptions(platform: string): Array<{ quality: string; format: string; label: string }> {
  const commonOptions = [
    { quality: '1080p', format: 'mp4', label: 'Full HD (1080p)' },
    { quality: '720p', format: 'mp4', label: 'HD (720p)' },
    { quality: '480p', format: 'mp4', label: 'SD (480p)' },
  ]

  switch (platform) {
    case 'youtube':
      return [
        { quality: '4k', format: 'mp4', label: '4K Ultra HD' },
        ...commonOptions,
        { quality: 'audio', format: 'mp3', label: 'Audio Only (MP3)' },
      ]
    case 'tiktok':
      return [
        { quality: 'hd', format: 'mp4', label: 'HD (No Watermark)' },
        { quality: 'sd', format: 'mp4', label: 'SD' },
        { quality: 'audio', format: 'mp3', label: 'Audio Only' },
      ]
    case 'instagram':
      return [
        { quality: 'original', format: 'mp4', label: 'Original Quality' },
        { quality: 'hd', format: 'mp4', label: 'HD' },
      ]
    case 'twitter':
      return [
        { quality: 'highest', format: 'mp4', label: 'Highest Available' },
        ...commonOptions.slice(1),
      ]
    case 'vimeo':
      return [
        { quality: '4k', format: 'mp4', label: '4K' },
        ...commonOptions,
      ]
    default:
      return commonOptions
  }
}