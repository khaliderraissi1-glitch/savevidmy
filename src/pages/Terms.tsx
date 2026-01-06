import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";

const Terms = () => {
  return (
    <Layout>
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto"
          >
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Terms of <span className="gradient-text">Service</span>
            </h1>
            <p className="text-muted-foreground mb-8">
              Last updated: January 2026
            </p>

            <div className="glass rounded-2xl p-8 prose prose-invert max-w-none">
              <h2 className="font-display text-xl font-semibold mt-0">1. Acceptance of Terms</h2>
              <p className="text-muted-foreground">
                By accessing and using SaveMyVid.uk ("the Service"), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our service.
              </p>

              <h2 className="font-display text-xl font-semibold">2. Description of Service</h2>
              <p className="text-muted-foreground">
                SaveMyVid.uk provides a free online tool that allows users to download videos from various social media platforms for personal use. We act as a technical intermediary and do not host, store, or distribute any video content.
              </p>

              <h2 className="font-display text-xl font-semibold">3. User Responsibilities</h2>
              <p className="text-muted-foreground">
                By using our service, you agree to:
              </p>
              <ul className="text-muted-foreground">
                <li>Only download content you have the right to access</li>
                <li>Respect copyright laws and intellectual property rights</li>
                <li>Use downloaded content for personal, non-commercial purposes only</li>
                <li>Comply with the terms of service of the source platforms</li>
                <li>Not use the service for any illegal activities</li>
              </ul>

              <h2 className="font-display text-xl font-semibold">4. Copyright & DMCA</h2>
              <p className="text-muted-foreground">
                SaveMyVid.uk respects intellectual property rights. We do not store any video content on our servers. If you believe that content accessible through our service infringes your copyright, please contact us with a detailed DMCA notice.
              </p>
              <p className="text-muted-foreground">
                <strong>Important:</strong> Users are solely responsible for ensuring they have the right to download and use any content they access through our service.
              </p>

              <h2 className="font-display text-xl font-semibold">5. Disclaimer of Liability</h2>
              <p className="text-muted-foreground">
                The Service is provided "as is" without warranties of any kind. We are not responsible for:
              </p>
              <ul className="text-muted-foreground">
                <li>The content, accuracy, or availability of third-party videos</li>
                <li>Any copyright infringement by users</li>
                <li>Service interruptions or technical issues</li>
                <li>Any damages resulting from the use of our service</li>
              </ul>

              <h2 className="font-display text-xl font-semibold">6. Prohibited Uses</h2>
              <p className="text-muted-foreground">
                You may not use our service to:
              </p>
              <ul className="text-muted-foreground">
                <li>Download copyrighted content without permission</li>
                <li>Sell, redistribute, or commercially exploit downloaded content</li>
                <li>Attempt to bypass any security measures</li>
                <li>Use automated tools to abuse the service</li>
                <li>Engage in any activity that violates applicable laws</li>
              </ul>

              <h2 className="font-display text-xl font-semibold">7. Modifications to Service</h2>
              <p className="text-muted-foreground">
                We reserve the right to modify, suspend, or discontinue the Service at any time without prior notice. We may also update these Terms of Service, and continued use of the service constitutes acceptance of any changes.
              </p>

              <h2 className="font-display text-xl font-semibold">8. Governing Law</h2>
              <p className="text-muted-foreground">
                These Terms shall be governed by and construed in accordance with the laws of the United Kingdom, without regard to its conflict of law provisions.
              </p>

              <h2 className="font-display text-xl font-semibold">9. Contact Information</h2>
              <p className="text-muted-foreground">
                For questions about these Terms of Service, please contact us at:
              </p>
              <p className="text-muted-foreground">
                Email: <a href="mailto:legal@savemyvid.uk" className="text-primary hover:underline">legal@savemyvid.uk</a>
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Terms;