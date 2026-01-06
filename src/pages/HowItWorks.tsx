import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Copy, Download, Link2, Sparkles, Shield, Zap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";

const steps = [
  {
    number: "01",
    icon: Link2,
    title: "Find Your Video",
    description: "Browse your favourite social media platform (YouTube, TikTok, Instagram, etc.) and find the video you want to download.",
    tip: "Make sure the video is publicly accessible for best results.",
  },
  {
    number: "02",
    icon: Copy,
    title: "Copy the Link",
    description: "Copy the video URL from your browser's address bar or use the share button on the platform's app.",
    tip: "On mobile, tap 'Share' then 'Copy Link' from the share menu.",
  },
  {
    number: "03",
    icon: Download,
    title: "Paste & Download",
    description: "Paste the URL into our downloader, click the download button, and save the video to your device.",
    tip: "Choose your preferred quality and format before downloading.",
  },
];

const features = [
  {
    icon: Sparkles,
    title: "AI-Powered Detection",
    description: "Our AI automatically detects the platform and finds the best available quality.",
  },
  {
    icon: Zap,
    title: "Instant Processing",
    description: "No waiting in queues. Videos are processed and ready in seconds.",
  },
  {
    icon: Shield,
    title: "No Registration",
    description: "No account needed. Just paste and download—it's that simple.",
  },
];

const HowItWorks = () => {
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
              How It <span className="gradient-text">Works</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Download videos in three simple steps. No technical knowledge required.
            </p>
          </motion.div>

          {/* Steps */}
          <div className="max-w-4xl mx-auto mb-24">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index }}
                className="relative"
              >
                <div className={`flex items-start gap-8 ${index !== steps.length - 1 ? "pb-16" : ""}`}>
                  {/* Step Number & Line */}
                  <div className="relative flex flex-col items-center">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-glow-secondary flex items-center justify-center glow-sm">
                      <span className="font-display font-bold text-xl text-primary-foreground">{step.number}</span>
                    </div>
                    {index !== steps.length - 1 && (
                      <div className="w-0.5 h-full bg-gradient-to-b from-primary/50 to-transparent absolute top-16" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-2">
                    <div className="glass rounded-2xl p-6 hover:border-primary/50 transition-colors">
                      <div className="flex items-center gap-3 mb-3">
                        <step.icon className="w-5 h-5 text-primary" />
                        <h3 className="font-display text-xl font-semibold">{step.title}</h3>
                      </div>
                      <p className="text-muted-foreground mb-4">{step.description}</p>
                      <div className="flex items-start gap-2 p-3 rounded-lg bg-primary/5 border border-primary/20">
                        <span className="text-primary text-sm">💡</span>
                        <span className="text-sm text-muted-foreground">{step.tip}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
              Why Users Love SaveMyVid
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index }}
                className="glass rounded-2xl p-6 text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Button variant="hero" size="xl" asChild>
              <Link to="/downloader">
                Start Downloading
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default HowItWorks;