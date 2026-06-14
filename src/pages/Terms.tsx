import SEO from '@/components/SEO';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const LAST_UPDATED = 'April 5, 2026';
const COMPANY = 'RevouGC';
const SITE = 'www.revougc.com';
const EMAIL = 'support@revokugc.com';

export default function Terms() {
  return (
    <>
      <SEO
        title="Terms & Conditions"
        description={`Read ${COMPANY}'s Terms & Conditions governing use of our website and UGC marketing services.`}
        canonical="/terms"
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
            Terms &amp; Conditions
          </h1>
          <p className="text-sm text-muted-foreground mb-12">
            Last updated: {LAST_UPDATED}
          </p>

          <div className="prose prose-neutral max-w-none text-foreground/80 space-y-8 text-[15px] leading-relaxed">
            <section>
              <h2 className="font-display text-xl font-bold text-foreground mb-3">1. Acceptance of Terms</h2>
              <p>
                By accessing or using the {COMPANY} website ({SITE}) and our UGC marketing services, you agree to be bound by these Terms &amp; Conditions. If you do not agree, please do not use our site or services.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-foreground mb-3">2. Services</h2>
              <p>
                {COMPANY} provides user-generated content (UGC) marketing services including but not limited to: connecting brands with content creators, producing UGC videos and reels, managing creator campaigns, and providing related marketing consultation.
              </p>
              <p>
                Service details, deliverables, and timelines are agreed upon separately for each project or plan selected.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-foreground mb-3">3. User Responsibilities</h2>
              <ul className="list-disc pl-6 space-y-1">
                <li>You must provide accurate and complete information when submitting forms or booking demos</li>
                <li>You are responsible for maintaining the confidentiality of your account credentials</li>
                <li>You agree not to use the site for any unlawful purpose or to violate applicable laws</li>
                <li>You must not attempt to gain unauthorized access to our systems or disrupt our services</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-foreground mb-3">4. Intellectual Property</h2>
              <p>
                All content on this website — including text, graphics, logos, icons, videos, and software — is the property of {COMPANY} or its content creators and is protected by applicable intellectual property laws.
              </p>
              <p>
                UGC content produced for clients is subject to the licensing terms specified in individual project agreements.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-foreground mb-3">5. Payment Terms</h2>
              <ul className="list-disc pl-6 space-y-1">
                <li>Pricing for services is as displayed on our website or as agreed in writing</li>
                <li>Payments are non-refundable once content production has commenced</li>
                <li>For subscription plans, cancellation requests must be made before the next billing cycle</li>
                <li>We reserve the right to modify pricing with prior notice</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-foreground mb-3">6. Content Delivery</h2>
              <p>
                Estimated delivery timelines are provided in good faith. While we strive to meet all deadlines, delays may occur due to factors beyond our control (creator availability, revision cycles, etc.).
              </p>
              <p>
                Clients are entitled to a reasonable number of revisions as specified in their plan.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-foreground mb-3">7. Limitation of Liability</h2>
              <p>
                {COMPANY} shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from the use of our website or services. Our total liability shall not exceed the amount paid by you for the services in question.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-foreground mb-3">8. Disclaimer</h2>
              <p>
                Our services are provided "as is" without warranties of any kind, express or implied. We do not guarantee specific results from UGC campaigns, including but not limited to sales, engagement, or follower growth.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-foreground mb-3">9. Third-Party Links</h2>
              <p>
                Our website may contain links to third-party websites. We are not responsible for the content, privacy policies, or practices of any third-party sites.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-foreground mb-3">10. Termination</h2>
              <p>
                We reserve the right to terminate or suspend access to our services at our sole discretion, without notice, for conduct that we believe violates these Terms or is harmful to other users or us.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-foreground mb-3">11. Governing Law</h2>
              <p>
                These Terms shall be governed by and construed in accordance with the laws of India. Any disputes arising from these Terms shall be resolved in the courts located in India.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-foreground mb-3">12. Changes to Terms</h2>
              <p>
                We may revise these Terms at any time by updating this page. Continued use of the site after changes constitutes acceptance of the revised Terms.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-foreground mb-3">13. Contact</h2>
              <p>For questions about these Terms, contact us at:</p>
              <p className="font-medium">
                Email: <a href={`mailto:${EMAIL}`} className="text-primary hover:underline">{EMAIL}</a>
              </p>
            </section>
          </div>

          {/* Footer links */}
          <div className="mt-16 pt-8 border-t border-border flex flex-wrap gap-6 text-sm text-muted-foreground">
            <Link to="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          </div>
        </div>
      </main>
    </>
  );
}
