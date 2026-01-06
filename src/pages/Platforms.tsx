import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";

const platforms = [
  {
    name: "YouTube",
    icon: "🎬",
    description: "Download videos, shorts, and playlists in multiple resolutions.",
    formats: ["MP4", "WebM", "MP3"],
    quality: ["4K", "1080p", "720p", "480p"],
  },
  {
    name: "TikTok",
    icon: "🎵",
    description: "Save TikTok videos without watermarks in high quality.",
    formats: ["MP4", "MP3"],
    quality: ["HD", "SD"],
  },
  {
    name: "Instagram",
    icon: "📸",
    description: "Download reels, stories, IGTV videos, and posts.",
    formats: ["MP4", "JPG"],
    quality: ["Original", "HD"],
  },
  {
    name: "Twitter / X",
    icon: "🐦",
    description: "Save tweets with videos, GIFs, and media content.",
    formats: ["MP4", "GIF"],
    quality: ["HD", "SD"],
  },
  {
    name: "Facebook",
    icon: "📘",
    description: "Download public videos, reels, and watch content.",
    formats: ["MP4"],
    quality: ["HD", "SD"],
  },
  {
    name: "Vimeo",
    icon: "🎥",
    description: "Save professional videos in cinema-quality resolution.",
    formats: ["MP4"],
    quality: ["4K", "1080p", "720p"],
  },
  {
    name: "Dailymotion",
    icon: "📺",
    description: "Download videos from Dailymotion in various formats.",
    formats: ["MP4", "MP3"],
    quality: ["1080p", "720p", "480p"],
  },
  {
    name: "Twitch",
    icon: "🎮",
    description: "Save clips, highlights, and VODs from Twitch streams.",
    formats: ["MP4"],
    quality: ["1080p", "720p"],
  },
  {
    name: "Reddit",
    icon: "🔴",
    description: "Download videos and GIFs from Reddit posts.",
    formats: ["MP4", "GIF"],
    quality: ["HD", "SD"],
  },
  {
    name: "Pinterest",
    icon: "📌",
    description: "Save videos and images from Pinterest pins.",
    formats: ["MP4", "JPG"],
    quality: ["HD"],
  },
];

const Platforms = () => {
  return (
    <Layout>
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Supported <span className="gradient-text">Platforms</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Download videos from 50+ social media platforms. Here are the most popular ones we support.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {platforms.map((platform, index) => (
              <motion.div
                key={platform.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 * index }}
                className="glass rounded-2xl p-6 hover:border-primary/50 transition-all group"
              >
                <div className="flex items-start gap-4 mb-4">
                  <span className="text-4xl">{platform.icon}</span>
                  <div>
                    <h3 className="font-display text-xl font-semibold">{platform.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{platform.description}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground w-16">Formats:</span>
                    <div className="flex flex-wrap gap-1">
                      {platform.formats.map((format) => (
                        <span
                          key={format}
                          className="px-2 py-0.5 text-xs rounded bg-primary/20 text-primary"
                        >
                          {format}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground w-16">Quality:</span>
                    <div className="flex flex-wrap gap-1">
                      {platform.quality.map((q) => (
                        <span
                          key={q}
                          className="px-2 py-0.5 text-xs rounded bg-secondary text-muted-foreground"
                        >
                          {q}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-border">
                  <Link
                    to="/downloader"
                    className="text-sm text-primary flex items-center gap-1 hover:gap-2 transition-all"
                  >
                    Download from {platform.name}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          {/* More Platforms Notice */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <div className="glass rounded-2xl p-8 max-w-2xl mx-auto">
              <h3 className="font-display text-xl font-semibold mb-4">
                And 40+ More Platforms!
              </h3>
              <p className="text-muted-foreground mb-6">
                We support many more platforms including Snapchat, LinkedIn, Tumblr, and more. 
                Just paste any video URL and we'll detect the platform automatically.
              </p>
              <Button variant="hero" asChild>
                <Link to="/downloader">
                  Try It Now
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Platforms;