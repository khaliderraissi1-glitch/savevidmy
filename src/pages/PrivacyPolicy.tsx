import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";

const PrivacyPolicy = () => {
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
              Privacy <span className="gradient-text">Policy</span>
            </h1>
            <p className="text-muted-foreground mb-8">
              Last updated: January 2026
            </p>

            <div className="glass rounded-2xl p-8 prose prose-invert max-w-none">
              <h2 className="font-display text-xl font-semibold mt-0">1. Introduction</h2>
              <p className="text-muted-foreground">
                Welcome to SaveMyVid.uk ("we," "our," or "us"). We are committed to protecting your privacy and personal data. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website.
              </p>

              <h2 className="font-display text-xl font-semibold">2. Information We Collect</h2>
              <p className="text-muted-foreground">
                <strong>Minimal Data Collection:</strong> We collect only the information necessary to provide our service:
              </p>
              <ul className="text-muted-foreground">
                <li>Video URLs you submit for processing (not stored after download)</li>
                <li>Basic analytics data (page views, device type, country)</li>
                <li>Contact information if you reach out to us</li>
              </ul>

              <h2 className="font-display text-xl font-semibold">3. How We Use Your Information</h2>
              <p className="text-muted-foreground">
                We use the collected information to:
              </p>
              <ul className="text-muted-foreground">
                <li>Process your video download requests</li>
                <li>Improve our website and services</li>
                <li>Respond to your enquiries</li>
                <li>Ensure security and prevent abuse</li>
              </ul>

              <h2 className="font-display text-xl font-semibold">4. Data Storage & Security</h2>
              <p className="text-muted-foreground">
                <strong>No Video Storage:</strong> We do not store any videos on our servers. All video processing happens in real-time, and URLs are discarded immediately after processing.
              </p>
              <p className="text-muted-foreground">
                We use industry-standard security measures including HTTPS encryption (TLS 1.3) to protect all data transmissions.
              </p>

              <h2 className="font-display text-xl font-semibold">5. Cookies</h2>
              <p className="text-muted-foreground">
                We use essential cookies for website functionality and anonymous analytics. We do not use cookies for advertising or tracking purposes.
              </p>

              <h2 className="font-display text-xl font-semibold">6. Your Rights (GDPR)</h2>
              <p className="text-muted-foreground">
                Under UK and EU data protection laws, you have the right to:
              </p>
              <ul className="text-muted-foreground">
                <li>Access your personal data</li>
                <li>Request correction of inaccurate data</li>
                <li>Request deletion of your data</li>
                <li>Object to data processing</li>
                <li>Data portability</li>
              </ul>

              <h2 className="font-display text-xl font-semibold">7. Third-Party Services</h2>
              <p className="text-muted-foreground">
                We may use third-party services for analytics and website hosting. These services have their own privacy policies, and we encourage you to review them.
              </p>

              <h2 className="font-display text-xl font-semibold">8. Children's Privacy</h2>
              <p className="text-muted-foreground">
                Our service is not intended for children under 13. We do not knowingly collect personal information from children.
              </p>

              <h2 className="font-display text-xl font-semibold">9. Changes to This Policy</h2>
              <p className="text-muted-foreground">
                We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page.
              </p>

              <h2 className="font-display text-xl font-semibold">10. Contact Us</h2>
              <p className="text-muted-foreground">
                If you have any questions about this Privacy Policy, please contact us at:
              </p>
              <p className="text-muted-foreground">
                Email: <a href="mailto:privacy@savemyvid.uk" className="text-primary hover:underline">privacy@savemyvid.uk</a>
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default PrivacyPolicy;