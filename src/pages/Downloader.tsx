import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Link2, Loader2, Check, AlertCircle, Sparkles, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Layout } from "@/components/layout/Layout";
import { useToast } from "@/hooks/use-toast";
import { videoDownloadApi, VideoAnalysis, DownloadOption } from "@/lib/api/video-download";

const supportedPlatforms = [
  "YouTube", "TikTok", "Instagram", "Twitter/X", "Facebook", 
  "Vimeo", "Dailymotion", "Twitch", "Reddit", "Pinterest"
];

const platformEmojis: Record<string, string> = {
  youtube: "🎬",
  tiktok: "🎵",
  instagram: "📸",
  twitter: "🐦",
  facebook: "📘",
  vimeo: "🎥",
  dailymotion: "📺",
  twitch: "🎮",
  reddit: "🔴",
  pinterest: "📌",
};

const Downloader = () => {
  const [url, setUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [analysis, setAnalysis] = useState<VideoAnalysis | null>(null);
  const [selectedQuality, setSelectedQuality] = useState<string>("");
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!url.trim()) {
      toast({
        title: "Please enter a URL",
        description: "Paste a video link from any supported platform.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setAnalysis(null);
    setSelectedQuality("");

    try {
      const result = await videoDownloadApi.analyze(url);
      setAnalysis(result);
      
      if (result.success) {
        toast({
          title: "Video Found!",
          description: `Detected ${result.platform} video. Select quality to download.`,
        });
        // Set default quality
        if (result.downloadOptions && result.downloadOptions.length > 0) {
          setSelectedQuality(result.downloadOptions[0].quality);
        }
      } else {
        toast({
          title: "Error",
          description: result.error || "Could not process this URL.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error('Error:', error);
      toast({
        title: "Error",
        description: "Failed to analyze video. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = async () => {
    if (!analysis?.success || !url) return;
    
    setIsLoading(true);
    
    try {
      const result = await videoDownloadApi.download(url, selectedQuality);
      
      if (result.success) {
        toast({
          title: "Processing Download",
          description: result.message || "Your video is being prepared.",
        });
        setAnalysis(result);
      } else {
        toast({
          title: "Download Error",
          description: result.error || "Failed to process download.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Download failed. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Layout>
      <section className="min-h-[80vh] flex items-center justify-center py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            {/* Header */}
            <div className="text-center mb-12">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/30 mb-6"
              >
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm">AI-Powered Detection</span>
              </motion.div>
              
              <h1 className="font-display text-3xl md:text-5xl font-bold mb-4">
                Download <span className="gradient-text">Any Video</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                Paste a video URL below and we'll handle the rest.
              </p>
            </div>

            {/* Download Form */}
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass rounded-2xl p-8 mb-8"
            >
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Link2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="url"
                    placeholder="Paste video URL here..."
                    value={url}
                    onChange={(e) => {
                      setUrl(e.target.value);
                      setAnalysis(null);
                    }}
                    className="pl-12 h-14 text-lg bg-secondary/50 border-border/50 focus:border-primary"
                  />
                </div>
                <Button
                  type="submit"
                  variant="hero"
                  size="xl"
                  disabled={isLoading}
                  className="min-w-[160px]"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Download className="w-5 h-5" />
                      Analyze
                    </>
                  )}
                </Button>
              </div>

              {/* Analysis Results */}
              <AnimatePresence>
                {analysis?.success && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mt-6 space-y-4"
                  >
                    {/* Platform Detection */}
                    <div className="flex items-center gap-3 p-4 rounded-lg bg-primary/10 border border-primary/30">
                      <span className="text-2xl">
                        {platformEmojis[analysis.platform || ''] || '🎬'}
                      </span>
                      <div className="flex-1">
                        <span className="text-sm font-medium capitalize">
                          {analysis.platform} Video Detected
                        </span>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          ID: {analysis.videoId}
                        </p>
                      </div>
                      <Check className="w-5 h-5 text-primary" />
                    </div>

                    {/* Quality Selection */}
                    {analysis.downloadOptions && analysis.downloadOptions.length > 0 && (
                      <div className="space-y-3">
                        <label className="text-sm font-medium">Select Quality</label>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                          {analysis.downloadOptions.map((option: DownloadOption) => (
                            <button
                              key={option.quality}
                              type="button"
                              onClick={() => setSelectedQuality(option.quality)}
                              className={`p-3 rounded-lg border text-left transition-all ${
                                selectedQuality === option.quality
                                  ? "border-primary bg-primary/20"
                                  : "border-border bg-secondary/30 hover:border-primary/50"
                              }`}
                            >
                              <span className="text-sm font-medium block">{option.label}</span>
                              <span className="text-xs text-muted-foreground uppercase">
                                {option.format}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Download Button */}
                    <Button
                      type="button"
                      variant="hero"
                      size="lg"
                      className="w-full"
                      onClick={handleDownload}
                      disabled={isLoading || !selectedQuality}
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          <Download className="w-5 h-5" />
                          Download {selectedQuality && `(${selectedQuality.toUpperCase()})`}
                        </>
                      )}
                    </Button>

                    {/* Next Steps Info */}
                    {analysis.nextSteps && (
                      <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                        <p className="text-sm font-medium mb-2">{analysis.message}</p>
                        <ul className="text-xs text-muted-foreground space-y-1">
                          {analysis.nextSteps.map((step, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-primary">•</span>
                              {step}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </motion.div>
                )}

                {analysis && !analysis.success && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 flex items-center gap-3 p-4 rounded-lg bg-destructive/10 border border-destructive/30"
                  >
                    <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0" />
                    <div>
                      <span className="text-sm">{analysis.error}</span>
                      {analysis.supportedPlatforms && (
                        <p className="text-xs text-muted-foreground mt-1">
                          Supported: {analysis.supportedPlatforms.join(', ')}
                        </p>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.form>

            {/* Supported Platforms */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-center"
            >
              <p className="text-sm text-muted-foreground mb-4">Supported Platforms</p>
              <div className="flex flex-wrap justify-center gap-2">
                {supportedPlatforms.map((platform) => (
                  <span
                    key={platform}
                    className="px-3 py-1.5 text-sm rounded-full bg-secondary/50 text-muted-foreground"
                  >
                    {platform}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Instructions */}
      <section className="py-16 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-2xl font-bold mb-8 text-center">
              How to Download
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { step: "1", title: "Copy Link", desc: "Copy the video URL from any social platform" },
                { step: "2", title: "Paste Here", desc: "Paste the link in the input field above" },
                { step: "3", title: "Download", desc: "Select quality and download your video" },
              ].map((item, index) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index }}
                  className="text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-glow-secondary flex items-center justify-center mx-auto mb-4 font-display font-bold text-primary-foreground">
                    {item.step}
                  </div>
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Downloader;