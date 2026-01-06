import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    category: "General",
    questions: [
      {
        q: "Is SaveMyVid free to use?",
        a: "Yes! SaveMyVid is completely free to use. There are no hidden fees, subscriptions, or premium tiers. We believe everyone should have access to their favourite videos.",
      },
      {
        q: "Do I need to create an account?",
        a: "No account registration is required. Simply paste your video URL and download instantly. We value your privacy and don't require any personal information.",
      },
      {
        q: "Is it legal to download videos?",
        a: "Downloading videos for personal use is generally legal. However, you should always respect copyright laws and the terms of service of the platforms you're downloading from. Never use downloaded content for commercial purposes without permission.",
      },
    ],
  },
  {
    category: "Technical",
    questions: [
      {
        q: "What video quality can I download?",
        a: "We offer the highest quality available from the source, including 4K, 1080p, 720p, and more. The available quality options depend on the original video's upload quality.",
      },
      {
        q: "Which platforms are supported?",
        a: "We support 50+ platforms including YouTube, TikTok, Instagram, Twitter/X, Facebook, Vimeo, Dailymotion, Twitch, Reddit, and many more. Check our Platforms page for the full list.",
      },
      {
        q: "Can I download videos on my phone?",
        a: "Absolutely! SaveMyVid works on all devices including iPhones, Android phones, tablets, and desktop computers. Our mobile-optimised design makes downloading on the go easy.",
      },
      {
        q: "Why isn't my video downloading?",
        a: "This could happen for several reasons: the video may be private, age-restricted, or removed from the platform. Try copying the URL again and make sure the video is publicly accessible.",
      },
    ],
  },
  {
    category: "Privacy & Security",
    questions: [
      {
        q: "Is my data safe?",
        a: "Your privacy is our priority. We don't store any videos on our servers—downloads are processed in real-time and delivered directly to you. We don't collect personal data beyond basic analytics.",
      },
      {
        q: "Do you use cookies?",
        a: "We use minimal, essential cookies for website functionality and analytics. We never use cookies for tracking or advertising purposes. See our Privacy Policy for more details.",
      },
      {
        q: "Are downloads encrypted?",
        a: "Yes, all connections to SaveMyVid use HTTPS encryption (TLS 1.3), ensuring your downloads and browsing are fully secured.",
      },
    ],
  },
];

const FAQ = () => {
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
              Frequently Asked <span className="gradient-text">Questions</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Got questions? We've got answers. Find everything you need to know about SaveMyVid.
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-12">
            {faqs.map((section, sectionIndex) => (
              <motion.div
                key={section.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * sectionIndex }}
              >
                <h2 className="font-display text-xl font-semibold mb-4 text-primary">
                  {section.category}
                </h2>
                <Accordion type="single" collapsible className="glass rounded-2xl overflow-hidden">
                  {section.questions.map((item, index) => (
                    <AccordionItem
                      key={index}
                      value={`${section.category}-${index}`}
                      className="border-b border-border last:border-0"
                    >
                      <AccordionTrigger className="px-6 py-4 hover:bg-secondary/50 text-left">
                        {item.q}
                      </AccordionTrigger>
                      <AccordionContent className="px-6 pb-4 text-muted-foreground">
                        {item.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </motion.div>
            ))}
          </div>

          {/* Still have questions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <div className="glass rounded-2xl p-8 max-w-xl mx-auto">
              <h3 className="font-display text-xl font-semibold mb-4">
                Still Have Questions?
              </h3>
              <p className="text-muted-foreground mb-6">
                Can't find what you're looking for? Our support team is here to help.
              </p>
              <Button variant="hero" asChild>
                <Link to="/contact">
                  Contact Support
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

export default FAQ;