import SEO from '@/components/SEO';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const LAST_UPDATED = 'April 5, 2026';
const COMPANY = 'RevouGC';
const SITE = 'www.revougc.com';
const EMAIL = 'support@revokugc.com';

export default function PrivacyPolicy() {
  return (
    <>
      <SEO
        title="Privacy Policy"
        description={`Read ${COMPANY}'s Privacy Policy to understand how we collect, use, and protect your personal data.`}
        canonical="/privacy-policy"
        noIndex={false}
      />

      <main className="bg-light min-h-screen py-20 px-4">
        <div className="max-w-3xl mx-auto">
          {/* Back link */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-10"
          >
            <ArrowLeft size={16} /> Back to Home
          </Link>

          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Privacy Policy
          </h1>
          <p className="text-sm text-muted-foreground mb-12">
            Last updated: {LAST_UPDATED}
          </p>

          <div className="prose prose-neutral max-w-none text-foreground/80 space-y-8 text-[15px] leading-relaxed">
            <section>
              <h2 className="font-display text-xl font-bold text-foreground mb-3">1. Introduction</h2>
              <p>
                {COMPANY} ("we", "our", or "us") operates the website <strong>{SITE}</strong>. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services. By using our site, you consent to the practices described in this policy.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-foreground mb-3">2. Information We Collect</h2>
              <p><strong>Personal Data:</strong> When you fill out a contact form, book a demo, or submit feedback, we may collect your name, email address, phone number, company name, and message content.</p>
              <p><strong>Usage Data:</strong> We automatically collect information such as your IP address, browser type, device information, pages visited, and time spent on our site through analytics tools.</p>
              <p><strong>Cookies:</strong> We use cookies and similar tracking technologies to enhance your experience. See Section 5 below for details.</p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-foreground mb-3">3. How We Use Your Information</h2>
              <ul className="list-disc pl-6 space-y-1">
                <li>To respond to your inquiries and provide our UGC marketing services</li>
                <li>To send you relevant information about our services (only with your consent)</li>
                <li>To improve our website, content, and user experience</li>
                <li>To analyze website traffic and usage patterns</li>
                <li>To comply with legal obligations</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-foreground mb-3">4. Data Sharing & Third Parties</h2>
              <p>We do not sell your personal data. We may share your information with:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li><strong>Service Providers:</strong> Supabase (database), Resend (email delivery), Vercel/hosting provider</li>
                <li><strong>Analytics:</strong> Google Analytics (GA4) for anonymized usage data</li>
                <li><strong>Legal Requirements:</strong> If required by law, regulation, or legal process</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-foreground mb-3">5. Cookies</h2>
              <p>Our website uses cookies to:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li><strong>Essential Cookies:</strong> Required for the site to function properly</li>
                <li><strong>Analytics Cookies:</strong> Help us understand how visitors interact with the site (Google Analytics)</li>
              </ul>
              <p>You can control or delete cookies through your browser settings. Disabling cookies may affect site functionality.</p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-foreground mb-3">6. Data Retention</h2>
              <p>We retain your personal data only for as long as necessary to fulfill the purposes outlined in this policy, or as required by law. Contact form submissions are retained for up to 24 months.</p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-foreground mb-3">7. Your Rights</h2>
              <p>Depending on your location, you may have the right to:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Access the personal data we hold about you</li>
                <li>Request correction or deletion of your data</li>
                <li>Withdraw consent for data processing</li>
                <li>Object to or restrict certain processing</li>
                <li>Request data portability</li>
              </ul>
              <p>To exercise these rights, contact us at <a href={`mailto:${EMAIL}`} className="text-primary font-medium hover:underline">{EMAIL}</a>.</p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-foreground mb-3">8. Security</h2>
              <p>We implement reasonable security measures to protect your data, including encryption in transit (HTTPS) and secure database storage. However, no method of transmission over the Internet is 100% secure.</p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-foreground mb-3">9. Children's Privacy</h2>
              <p>Our services are not directed to individuals under 18. We do not knowingly collect personal data from minors.</p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-foreground mb-3">10. Changes to This Policy</h2>
              <p>We may update this Privacy Policy periodically. Changes will be posted on this page with an updated "Last updated" date. We encourage you to review this policy regularly.</p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-foreground mb-3">11. Contact Us</h2>
              <p>If you have questions about this Privacy Policy, please contact us at:</p>
              <p className="font-medium">
                Email: <a href={`mailto:${EMAIL}`} className="text-primary hover:underline">{EMAIL}</a>
              </p>
            </section>
          </div>

          {/* Footer links */}
          <div className="mt-16 pt-8 border-t border-border flex flex-wrap gap-6 text-sm text-muted-foreground">
            <Link to="/terms" className="hover:text-primary transition-colors">Terms & Conditions</Link>
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          </div>
        </div>
      </main>
    </>
  );
}
